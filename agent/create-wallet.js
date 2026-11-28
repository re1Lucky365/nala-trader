// Nala Trader — create-wallet.js
// Generate 1 wallet baru khusus hackathon, simpan private key HANYA ke .env lokal.
// TIDAK PERNAH print private key / mnemonic ke output atau file lain — hanya alamat.
const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

const ENV_FILE = path.join(__dirname, '.env');
if (fs.existsSync(ENV_FILE) && fs.readFileSync(ENV_FILE, 'utf8').includes('PRIVATE_KEY=')) {
  console.log('Wallet sudah ada di .env — tidak membuat yang baru.');
  const env = fs.readFileSync(ENV_FILE, 'utf8');
  const m = env.match(/WALLET_ADDRESS=(0x[0-9a-fA-F]{40})/);
  if (m) console.log('Alamat wallet:', m[1]);
  process.exit(0);
}

const wallet = ethers.Wallet.createRandom();
const lines = [
  '# Nala Trader — wallet khusus hackathon (TESTNET ONLY). JANGAN commit file ini.',
  `PRIVATE_KEY=${wallet.privateKey}`,
  `WALLET_ADDRESS=${wallet.address}`,
  'HSK_NETWORK=testnet',
  'MODE=paper',
  '',
];
fs.writeFileSync(ENV_FILE, lines.join('\n'), { mode: 0o600 });
console.log('Wallet hackathon baru dibuat dan disimpan ke agent/.env (mode 600).');
console.log('Alamat wallet:', wallet.address);
console.log('Langkah berikut: minta testnet HSK di https://faucet.hsk.xyz untuk alamat di atas, lalu cek saldo: npm run balance');
