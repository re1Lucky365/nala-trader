// Nala Trader — check-balance.js (read-only): cek saldo HSK + token wallet test.
require('dotenv').config();
const { ethers } = require('ethers');
const { net } = require('./config');

const ERC20_ABI = ['function balanceOf(address) view returns (uint256)', 'function symbol() view returns (string)'];

async function main() {
  const addr = process.env.WALLET_ADDRESS;
  if (!addr) { console.log('WALLET_ADDRESS belum di-set di .env — jalankan: npm run wallet'); process.exit(1); }
  const provider = new ethers.JsonRpcProvider(net.rpc, net.chainId, { staticNetwork: true });
  const hsk = await provider.getBalance(addr);
  console.log(`Network : ${net.name} (chain ${net.chainId})`);
  console.log(`Wallet  : ${addr}`);
  console.log(`HSK     : ${ethers.formatEther(hsk)}`);
  for (const [sym, t] of Object.entries(net.tokens)) {
    const c = new ethers.Contract(t.address, ERC20_ABI, provider);
    const b = await c.balanceOf(addr);
    console.log(`${sym.padEnd(8)}: ${ethers.formatUnits(b, t.decimals)}`);
  }
}
main().catch((e) => { console.error('gagal cek saldo:', e.message.slice(0, 200)); process.exit(1); });
