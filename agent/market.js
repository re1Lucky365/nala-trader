// Nala Trader — market.js
// Baca harga live dari HSKSwap: QuoterV2 (quoteExactInputSingle) + pool slot0/TWAP,
// dengan fallback ke subgraph bila RPC gagal.
const { ethers } = require('ethers');
const { net } = require('./config');

const QUOTER_ABI = [
  'function quoteExactInputSingle((address tokenIn, address tokenOut, uint256 amountIn, uint24 fee, uint160 sqrtPriceLimitX96) params) external returns (uint256 amountOut, uint160 sqrtPriceX96After, uint32 initializedTicksCrossed, uint256 gasEstimate)',
];
const POOL_ABI = [
  'function slot0() external view returns (uint160 sqrtPriceX96, int24 tick, uint16 observationIndex, uint16 observationCardinality, uint16 observationCardinalityNext, uint8 feeProtocol, bool unlocked)',
  'function token0() external view returns (address)',
  'function token1() external view returns (address)',
  'function fee() external view returns (uint24)',
  'function liquidity() external view returns (uint128)',
  'function observe(uint32[] secondsAgos) external view returns (int56[] tickCumulatives, uint160[] secondsPerLiquidityCumulativeX128s)',
];
const ERC20_ABI = [
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
];

let provider = null;
function getProvider() {
  if (!provider) provider = new ethers.JsonRpcProvider(net.rpc, net.chainId, { staticNetwork: true });
  return provider;
}

// Harga dari sqrtPriceX96 pool: price = (sqrtPriceX96 / 2^96)^2, disesuaikan desimal.
function priceFromSqrt(sqrtPriceX96, dec0, dec1) {
  const p = (Number(sqrtPriceX96) / 2 ** 96) ** 2;
  return p * 10 ** (dec0 - dec1); // harga token1 per token0
}

async function getPoolState(poolAddr) {
  const pool = new ethers.Contract(poolAddr, POOL_ABI, getProvider());
  const [slot0, liq, t0, t1, fee] = await Promise.all([
    pool.slot0(), pool.liquidity(), pool.token0(), pool.token1(), pool.fee(),
  ]);
  return { address: poolAddr, sqrtPriceX96: slot0.sqrtPriceX96, tick: Number(slot0.tick), liquidity: liq.toString(), token0: t0, token1: t1, fee: Number(fee) };
}

// TWAP dari observe(): rata-rata tick selama window, dikonversi ke harga.
async function getTwap(poolAddr, windowSec, dec0, dec1) {
  const pool = new ethers.Contract(poolAddr, POOL_ABI, getProvider());
  const [cumul] = await pool.observe([windowSec, 0]);
  const avgTick = Number(cumul[1] - cumul[0]) / windowSec;
  const price = 1.0001 ** avgTick * 10 ** (dec0 - dec1);
  return { avgTick, price };
}

// Quote via QuoterV2: berapa tokenOut untuk amountIn tokenIn (static call, gratis).
async function quote(tokenIn, tokenOut, amountIn, fee) {
  const quoter = new ethers.Contract(net.contracts.quoterV2, QUOTER_ABI, getProvider());
  const params = {
    tokenIn: tokenIn.address, tokenOut: tokenOut.address,
    amountIn: ethers.parseUnits(String(amountIn), tokenIn.decimals),
    fee, sqrtPriceLimitX96: 0,
  };
  const [amountOut] = await quoter.quoteExactInputSingle.staticCall(params);
  const out = Number(ethers.formatUnits(amountOut, tokenOut.decimals));
  return { amountIn: Number(amountIn), amountOut: out, price: out / Number(amountIn), gasEstimate: null };
}

// Harga + likuiditas per pair yang dikonfigurasi. Mengembalikan objek per pair.
async function getMarketSnapshot(settings) {
  const snapshot = { network: net.name, chainId: net.chainId, ts: new Date().toISOString(), pairs: {}, errors: [] };
  for (const [pairName, poolCfg] of Object.entries(net.pools)) {
    try {
      const t0 = net.tokens[poolCfg.token0];
      const t1 = net.tokens[poolCfg.token1];
      const pool = await getPoolState(poolCfg.address);
      const priceT1PerT0 = priceFromSqrt(pool.sqrtPriceX96, t0.decimals, t1.decimals);
      let twap = null;
      try { twap = await getTwap(poolCfg.address, settings.twapWindowSec, t0.decimals, t1.decimals); } catch (e) { /* pool baru tanpa observasi */ }
      // Quote 100 unit quote-asset -> base, dan sebaliknya, untuk harga eksekusi riil.
      let quoteOut = null;
      try {
        const q = await quote(t1, t0, 100, poolCfg.fee); // 100 token1 -> token0
        quoteOut = { in: 100, out: q.amountOut, price: q.price };
      } catch (e) { snapshot.errors.push(`${pairName} quote: ${e.message.slice(0, 120)}`); }
      snapshot.pairs[pairName] = {
        pool: poolCfg.address, fee: poolCfg.fee, token0: poolCfg.token0, token1: poolCfg.token1,
        price: priceT1PerT0, // harga token1 per 1 token0 (mis. WHSK per USDT bila token0=USDT)
        // Harga USD aset non-stable dari PAIR INI SENDIRI (jangan dicampur antar pool).
        priceUsd: ['USDT', 'USDC'].includes(poolCfg.token1) ? priceT1PerT0 : ['USDT', 'USDC'].includes(poolCfg.token0) ? 1 / priceT1PerT0 : null,
        tick: pool.tick, liquidity: pool.liquidity,
        twapPrice: twap ? twap.price : null, twapWindowSec: settings.twapWindowSec,
        quote100: quoteOut,
      };
    } catch (e) {
      snapshot.errors.push(`${pairName}: ${e.message.slice(0, 160)}`);
    }
  }
  // Harga USD kanonis per aset: HANYA dari pair yang stable-nya = quote asset
  // (settings.quoteAsset, default USDT). Pool stable lain (mis. USDC testnet
  // yang harganya tidak $1-pegged / stale) tidak boleh menimpa harga kanonis.
  snapshot.pricesUsd = {};
  for (const [pairName, p] of Object.entries(snapshot.pairs)) {
    if (!p || p.priceUsd == null) continue;
    const base = ['USDT', 'USDC'].includes(p.token1) ? p.token0 : p.token1;
    const stable = ['USDT', 'USDC'].includes(p.token1) ? p.token1 : p.token0;
    if (stable === settings.quoteAsset) snapshot.pricesUsd[base] = p.priceUsd;
  }
  // Fallback: bila tidak ada pair quote-asset, pakai pair stable pertama.
  if (Object.keys(snapshot.pricesUsd).length === 0) {
    for (const p of Object.values(snapshot.pairs)) {
      if (!p || p.priceUsd == null) continue;
      const base = ['USDT', 'USDC'].includes(p.token1) ? p.token0 : p.token1;
      if (!(base in snapshot.pricesUsd)) snapshot.pricesUsd[base] = p.priceUsd;
    }
  }
  return snapshot;
}

// Fallback: harga dari subgraph (bila RPC mati).
async function getPricesFromSubgraph() {
  const query = `{ pools(first: 20){ id token0{ symbol } token1{ symbol } token0Price token1Price totalValueLockedUSD } }`;
  const res = await fetch(net.subgraph, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  const json = await res.json();
  if (json.errors) throw new Error('subgraph: ' + JSON.stringify(json.errors).slice(0, 200));
  return json.data.pools;
}

module.exports = { getProvider, getMarketSnapshot, getPricesFromSubgraph, quote, getPoolState, getTwap, priceFromSqrt };
