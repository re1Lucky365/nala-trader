// Nala Trader — scripts/deploy.js
// Deploy NalaVault ke HSK testnet (133) atau mainnet (177).
//   npx hardhat run scripts/deploy.js --network hskTestnet
//   npx hardhat run scripts/deploy.js --network hskMainnet   // HANYA bila disetujui!
// Router HSKSwap: testnet 0xa6914E66690c6794244B5f66a09eAEbf66254237
//                 mainnet 0x2c16f75b95Cf1390c328aB70e2CEE7f4b80bD8F3
// Batas default: maxTradeUsd = 50 (dalam satuan quote token), maxTradeBps = 1000 (10%).
const { ethers, network } = require('hardhat');

const ROUTERS = {
  hskTestnet: '0xa6914E66690c6794244B5f66a09eAEbf66254237',
  hskMainnet: '0x2c16f75b95Cf1390c328aB70e2CEE7f4b80bD8F3',
};

async function main() {
  const [deployer] = await ethers.getSigners();
  if (!deployer) throw new Error('tidak ada signer — isi PRIVATE_KEY di agent/.env (wallet test hackathon)');
  const router = ROUTERS[network.name];
  if (!router) throw new Error(`network ${network.name} tidak dikenal (hskTestnet|hskMainnet)`);
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`Network : ${network.name} (chain ${network.config.chainId})`);
  console.log(`Deployer: ${deployer.address}`);
  console.log(`Saldo   : ${ethers.formatEther(balance)} HSK`);
  console.log(`Router  : ${router}`);
  if (balance === 0n) throw new Error('saldo HSK 0 — minta faucet dulu: https://faucet.hsk.xyz');

  const maxTradeUsd = ethers.parseUnits(process.env.MAX_TRADE_USD || '50', 18);
  const maxTradeBps = parseInt(process.env.MAX_TRADE_BPS || '1000', 10);
  const Vault = await ethers.getContractFactory('NalaVault');
  const vault = await Vault.deploy(router, deployer.address, maxTradeUsd, maxTradeBps);
  await vault.waitForDeployment();
  const addr = await vault.getAddress();
  console.log(`NalaVault ter-deploy di: ${addr}`);
  console.log(`Explorer: ${network.name === 'hskTestnet' ? 'https://testnet-explorer.hskchain.net/address/' : 'https://hsk.blockscout.com/address/'}${addr}`);
  console.log('Langkah berikut: setAgent(<alamat wallet agent>) via owner, lalu deposit token.');
}

main().catch((e) => { console.error(e.message); process.exit(1); });
