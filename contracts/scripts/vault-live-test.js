// Nala Trader — scripts/vault-live-test.js
// Uji end-to-end NalaVault di testnet: setAgent -> deposit WHSK -> swapViaRouter.
//   VAULT_ADDRESS=0x... npx hardhat run scripts/vault-live-test.js --network hskTestnet
// Batas vault: maxTradeUsd=50, maxTradeBps=1000 (10%). Deposit 0.01 WHSK,
// swap 0.001 WHSK (10% dari saldo) WHSK -> USDT fee 500.
const { ethers } = require('hardhat');

const WHSK = '0xCA8aAceEC5Db1e91B9Ed3a344bA026c4a2B3ebF6';
const USDT = '0x98b6173a8b7dfc52ce8bc88f1184a918a1ccaa4f';
const QUOTER = '0x73820d9eE5Bf1BfcD429580320FC7A374E8fa1cC';

const ERC20_ABI = [
  'function approve(address spender, uint256 amount) external returns (bool)',
  'function balanceOf(address account) external view returns (uint256)',
];
const QUOTER_ABI = [
  'function quoteExactInputSingle((address tokenIn, address tokenOut, uint256 amountIn, uint24 fee, uint160 sqrtPriceLimitX96) params) external returns (uint256 amountOut, uint160 sqrtPriceLimitX96After, uint32 initializedTicksCrossed, uint256 gasEstimate)',
];

async function main() {
  const vaultAddr = process.env.VAULT_ADDRESS;
  if (!vaultAddr) throw new Error('set VAULT_ADDRESS dulu');
  const [wallet] = await ethers.getSigners();
  console.log('Wallet :', wallet.address);
  console.log('Vault  :', vaultAddr);

  const vault = await ethers.getContractAt('NalaVault', vaultAddr);
  console.log('maxTradeUsd:', ethers.formatUnits(await vault.maxTradeUsd(), 18), '| maxTradeBps:', (await vault.maxTradeBps()).toString());

  // 1. setAgent(wallet)
  console.log('setAgent...');
  let tx = await vault.setAgent(wallet.address, true);
  let rc = await tx.wait();
  console.log(' setAgent tx:', tx.hash, '| status:', rc.status);

  // 2. Deposit 0.01 WHSK ke vault
  const whsk = new ethers.Contract(WHSK, ERC20_ABI, wallet);
  const depositAmt = ethers.parseEther('0.01');
  console.log('Saldo WHSK wallet:', ethers.formatEther(await whsk.balanceOf(wallet.address)));
  tx = await whsk.approve(vaultAddr, depositAmt);
  await tx.wait();
  tx = await vault.deposit(WHSK, depositAmt);
  rc = await tx.wait();
  console.log(' deposit tx:', tx.hash, '| status:', rc.status);
  console.log(' Saldo WHSK vault:', ethers.formatEther(await whsk.balanceOf(vaultAddr)));

  // 3. Quote + swapViaRouter 0.001 WHSK -> USDT (10% dari saldo vault)
  const quoter = new ethers.Contract(QUOTER, QUOTER_ABI, wallet);
  const amountIn = ethers.parseEther('0.001');
  const [quotedOut] = await quoter.quoteExactInputSingle.staticCall({
    tokenIn: WHSK, tokenOut: USDT, amountIn, fee: 500, sqrtPriceLimitX96: 0,
  });
  const minOut = (quotedOut * 9950n) / 10000n;
  console.log('Quote 0.001 WHSK ->', ethers.formatEther(quotedOut), 'USDT | minOut (0.5% slip):', ethers.formatEther(minOut));
  tx = await vault.swapViaRouter(WHSK, USDT, 500, amountIn, minOut);
  rc = await tx.wait();
  console.log(' swapViaRouter tx:', tx.hash, '| status:', rc.status, '| block:', rc.blockNumber);
  const usdt = new ethers.Contract(USDT, ERC20_ABI, wallet);
  console.log(' Saldo USDT vault:', ethers.formatEther(await usdt.balanceOf(vaultAddr)));
  console.log(' Saldo WHSK vault:', ethers.formatEther(await whsk.balanceOf(vaultAddr)));
  console.log('Explorer:', `https://testnet-explorer.hskchain.net/tx/${tx.hash}`);
  console.log('VAULT LIVE TEST SELESAI — BERHASIL');
}

main().catch((e) => { console.error('GAGAL:', e.message); process.exit(1); });
