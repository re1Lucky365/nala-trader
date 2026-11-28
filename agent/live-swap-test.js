// Nala Trader — live-swap-test.js (sekali jalan, testnet)
// Bukti live: wrap HSK -> WHSK, lalu SELL WHSK -> USDT via executor live
// (SwapRouter02), setelah risk.checkTrade() mengizinkan.
// Trade kecil $1 (<= position size 5% dari bankroll $1000, <= max 10%).
// Jalankan dari agent/:  MODE=live node live-swap-test.js
require('dotenv').config();
const fs = require('fs');
const { ethers } = require('ethers');
const { net, DEFAULT_SETTINGS } = require('./config');
const { getProvider, quote } = require('./market');
const { execute, getWallet } = require('./executor');
const { checkTrade } = require('./risk');
const { loadState, loadSettings, saveState } = require('./agent');

const WHSK_ABI = [
  'function deposit() payable',
  'function balanceOf(address) view returns (uint256)',
  'function withdraw(uint256) external',
];

async function main() {
  const settings = { ...loadSettings(), mode: 'live' };
  const state = loadState();
  const wallet = getWallet();
  if (!wallet) throw new Error('PRIVATE_KEY belum di-set di agent/.env');
  console.log('Wallet :', wallet.address);
  console.log('Network:', net.name, 'chain', net.chainId);

  const provider = getProvider();
  const whsk = new ethers.Contract(net.tokens.WHSK.address, WHSK_ABI, wallet);

  // 1. Wrap 0.02 HSK -> WHSK (biaya gas kecil, sisakan HSK untuk gas)
  const wrapAmt = ethers.parseEther('0.02');
  const balBefore = await provider.getBalance(wallet.address);
  console.log('Saldo HSK sebelum wrap:', ethers.formatEther(balBefore));
  const whskBefore = await whsk.balanceOf(wallet.address);
  console.log('Saldo WHSK sebelum wrap:', ethers.formatEther(whskBefore));
  console.log('Wrap 0.02 HSK -> WHSK...');
  const wrapTx = await whsk.deposit({ value: wrapAmt });
  const wrapRc = await wrapTx.wait();
  console.log('Wrap tx:', wrapTx.hash, '| status:', wrapRc.status, '| block:', wrapRc.blockNumber);

  // 2. Harga live WHSK (USDT per WHSK)
  const q1 = await quote(net.tokens.WHSK, net.tokens.USDT, 1, 500);
  const price = q1.amountOut; // 1 WHSK -> x USDT
  console.log('Harga live: 1 WHSK =', price, 'USDT');

  // 3. Trade SELL $1 WHSK -> USDT, lewat risk manager
  const trade = { asset: 'WHSK', side: 'SELL', usdSize: 1, price };
  const verdict = checkTrade(trade, { ...state, positions: state.positions, trades: state.trades, dailyPnlUsd: state.pnlToday, lastLossTs: state.lastLossTs }, settings);
  console.log('Risk check:', verdict.allowed ? 'DIIZINKAN' : 'DITOLAK', verdict.reasons.join('; '));
  if (!verdict.allowed) throw new Error('risk menolak trade test');

  // 4. Eksekusi live via executor
  console.log('Eksekusi live SELL $1 WHSK -> USDT via SwapRouter02...');
  const fill = await execute(trade, settings, state);
  console.log('FILL:', JSON.stringify(fill, null, 2));

  // 5. Catat ke state.json (format sama seperti agent.js)
  state.trades.push({
    time: new Date().toISOString(), mode: 'live', asset: fill.asset, side: fill.side,
    amountIn: fill.amountIn, tokenIn: fill.tokenIn, amountOut: fill.amountOut, tokenOut: fill.tokenOut,
    fillPrice: fill.fillPrice, txHash: fill.txHash, blockNumber: fill.blockNumber, fee: fill.fee,
  });
  state.tradesToday = (state.trades || []).filter((t) => (t.time || t.ts || '').slice(0, 10) === state.dailyDate).length;
  saveState(state);

  const whskAfter = await whsk.balanceOf(wallet.address);
  const usdt = new ethers.Contract(net.tokens.USDT.address, ['function balanceOf(address) view returns (uint256)'], provider);
  console.log('Saldo WHSK sesudah:', ethers.formatEther(whskAfter));
  console.log('Saldo USDT sesudah:', ethers.formatEther(await usdt.balanceOf(wallet.address)));
  console.log('Saldo HSK sesudah:', ethers.formatEther(await provider.getBalance(wallet.address)));
  console.log('Explorer swap:', `${net.explorer}/tx/${fill.txHash}`);
  console.log('LIVE SWAP TEST SELESAI — BERHASIL');
}

main().catch((e) => { console.error('GAGAL:', e.message); process.exit(1); });
