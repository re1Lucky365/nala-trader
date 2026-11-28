// Nala Trader — executor.js
// Eksekusi swap via HSKSwap SwapRouter02 exactInputSingle.
// Mode paper: simulasi — fill dicatat di harga quoter, tanpa tx on-chain.
// Mode live:  kirim tx sungguhan. HANYA bila wallet + alamat testnet valid,
//             dan risk.checkTrade() sudah mengizinkan (dipanggil dari agent.js).
const { ethers } = require('ethers');
const { net } = require('./config');
const { getProvider, quote } = require('./market');

const ROUTER_ABI = [
  // HSKSwap testnet SwapRouter02 memakai struct 7 field TANPA deadline
  // (selector 0x04e45aaf — BUKAN 0x414bf389 standar Uniswap).
  // Terbukti dari tx sukses 0xc712b4d0… di testnet + selector tidak ada
  // di bytecode router (0x414bf389 absen). Struct standar 8 field revert
  // tanpa data karena selector tidak dikenal router ini.
  'function exactInputSingle((address tokenIn, address tokenOut, uint24 fee, address recipient, uint256 amountIn, uint256 amountOutMinimum, uint160 sqrtPriceLimitX96) params) external payable returns (uint256 amountOut)',
];
const ERC20_ABI = [
  'function approve(address spender, uint256 amount) external returns (bool)',
  'function allowance(address owner, address spender) external view returns (uint256)',
  'function balanceOf(address account) external view returns (uint256)',
  'function decimals() external view returns (uint8)',
];

function getWallet() {
  if (!process.env.PRIVATE_KEY) return null;
  return new ethers.Wallet(process.env.PRIVATE_KEY, getProvider());
}

async function ensureAllowance(wallet, token, amount) {
  const erc20 = new ethers.Contract(token.address, ERC20_ABI, wallet);
  const allowance = await erc20.allowance(wallet.address, net.contracts.swapRouter02);
  if (allowance < amount) {
    const tx = await erc20.approve(net.contracts.swapRouter02, amount);
    await tx.wait();
    return tx.hash;
  }
  return null;
}

// trade: { asset, side, usdSize, price, pair, fee }
// quoteAsset selalu USDT/USDC; BUY = quote -> asset, SELL = asset -> quote.
async function execute(trade, settings, state) {
  const quoteToken = net.tokens[settings.quoteAsset];
  const baseToken = net.tokens[trade.asset];
  if (!quoteToken || !baseToken) throw new Error(`token tidak dikenal: ${trade.asset}/${settings.quoteAsset}`);
  const pairCfg = Object.values(net.pools).find(
    (p) => (p.token0 === trade.asset && p.token1 === settings.quoteAsset) || (p.token1 === trade.asset && p.token0 === settings.quoteAsset)
  );
  const fee = pairCfg ? pairCfg.fee : 3000;
  const isBuy = trade.side === 'BUY';
  const tokenIn = isBuy ? quoteToken : baseToken;
  const tokenOut = isBuy ? baseToken : quoteToken;
  const amountIn = isBuy
    ? ethers.parseUnits(String(trade.usdSize), quoteToken.decimals)
    : ethers.parseUnits(String(trade.usdSize / trade.price), baseToken.decimals);

  if (settings.mode === 'paper') {
    const q = await quote(tokenIn, tokenOut, Number(ethers.formatUnits(amountIn, tokenIn.decimals)), fee);
    const fill = {
      mode: 'paper', txHash: null, asset: trade.asset, side: trade.side,
      amountIn: Number(ethers.formatUnits(amountIn, tokenIn.decimals)), tokenIn: tokenIn.symbol,
      amountOut: q.amountOut, tokenOut: tokenOut.symbol,
      fillPrice: isBuy ? trade.usdSize / q.amountOut : q.amountOut / Number(ethers.formatUnits(amountIn, tokenIn.decimals)),
      fee, slippageBps: settings.slippageBps, ts: new Date().toISOString(),
    };
    return fill;
  }

  // ---- LIVE ----
  const wallet = getWallet();
  if (!wallet) throw new Error('mode live: PRIVATE_KEY belum di-set');
  const balance = await getProvider().getBalance(wallet.address);
  if (balance === 0n) throw new Error(`mode live: wallet ${wallet.address} belum ada saldo HSK (faucet dulu)`);
  const q = await quote(tokenIn, tokenOut, Number(ethers.formatUnits(amountIn, tokenIn.decimals)), fee);
  // q.amountOut adalah Number (float) — hitung minOut dalam BigInt raw units.
  const amountOutRaw = ethers.parseUnits(q.amountOut.toFixed(tokenOut.decimals), tokenOut.decimals);
  const minOutUnits = (amountOutRaw * BigInt(10000 - settings.slippageBps)) / 10000n;
  if (tokenIn.address !== net.tokens.WHSK.address || true) {
    // ERC20 in: butuh approve (kecuali native — di sini semua via token ERC20)
    await ensureAllowance(wallet, tokenIn, amountIn);
  }
  const router = new ethers.Contract(net.contracts.swapRouter02, ROUTER_ABI, wallet);
  const tx = await router.exactInputSingle({
    tokenIn: tokenIn.address, tokenOut: tokenOut.address, fee,
    recipient: wallet.address, amountIn,
    amountOutMinimum: minOutUnits, sqrtPriceLimitX96: 0,
  });
  const receipt = await tx.wait();
  return {
    mode: 'live', txHash: tx.hash, blockNumber: receipt.blockNumber,
    asset: trade.asset, side: trade.side,
    amountIn: Number(ethers.formatUnits(amountIn, tokenIn.decimals)), tokenIn: tokenIn.symbol,
    amountOut: q.amountOut, tokenOut: tokenOut.symbol,
    fillPrice: isBuy ? trade.usdSize / q.amountOut : q.amountOut / Number(ethers.formatUnits(amountIn, tokenIn.decimals)),
    fee, slippageBps: settings.slippageBps, ts: new Date().toISOString(),
  };
}

module.exports = { execute, getWallet };
