// Nala Trader — hardhat.config.js
// Networks: HSK Chain testnet (133) & mainnet (177).
// JANGAN deploy ke mainnet tanpa persetujuan eksplisit. Private key hanya dari .env.
require('@nomicfoundation/hardhat-ethers');
require('@nomicfoundation/hardhat-chai-matchers');
require('dotenv').config({ path: '../agent/.env' });

const PK = process.env.PRIVATE_KEY && /^0x[0-9a-fA-F]{64}$/.test(process.env.PRIVATE_KEY)
  ? [process.env.PRIVATE_KEY]
  : [];

module.exports = {
  solidity: { version: '0.8.24', settings: { optimizer: { enabled: true, runs: 200 } } },
  paths: { sources: './contracts', tests: './test', cache: './cache', artifacts: './artifacts' },
  networks: {
    hardhat: {},
    hskTestnet: {
      url: 'https://testnet.hsk.xyz',
      chainId: 133,
      accounts: PK,
    },
    hskMainnet: {
      url: 'https://mainnet.hsk.xyz',
      chainId: 177,
      accounts: PK,
    },
  },
};
