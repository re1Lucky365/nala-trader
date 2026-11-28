// Nala Trader — config.js
// Semua alamat terverifikasi 2026-11-28:
//  - Testnet (chain 133): dari @hskswap/sdk-core v1.0.3 CHAIN_TO_ADDRESSES_MAP,
//    dikonfirmasi on-chain via eth_call Factory.getPool(USDT, WHSK, 500)
//    -> 0xff2b7e501c870980bf5641b4a70d0f9fb0f6f6ab (cocok dengan subgraph testnet).
//  - Mainnet (chain 177): dari RESEARCH.md + @hskswap/sdk-core + subgraph mainnet.
//  - Token testnet: WHSK + USDT (18 des) + USDC (6 des) dari subgraph testnet.
//    Testnet TIDAK punya WETH/WBTC — pair testnet hanya USDT/WHSK & USDC/WHSK.
//  - Token mainnet: USDT 0xf1b50e... (6 des), WETH 0xefd4bc... , WBTC 0x6119ca...
//    (lengkap di bawah, dari subgraph mainnet).
require('dotenv').config();

const NETWORKS = {
  testnet: {
    chainId: 133,
    name: 'HSK Chain Testnet',
    rpc: process.env.HSK_TESTNET_RPC || 'https://testnet.hsk.xyz',
    explorer: 'https://testnet-explorer.hskchain.net',
    faucet: 'https://faucet.hsk.xyz',
    subgraph: 'https://graphnode-testnet.hashkeychain.net/subgraphs/name/uniswap-v3/hsk-test',
    contracts: {
      factory: '0x2dC2c21D1049F786C535bF9d45F999dB5474f3A0',
      swapRouter02: '0xa6914E66690c6794244B5f66a09eAEbf66254237',
      quoterV2: '0x73820d9eE5Bf1BfcD429580320FC7A374E8fa1cC',
      nonfungiblePositionManager: '0x73dEc6bfa6751509b08480bd97f54b874E3b20e8',
      multicall: '0x47F625Ec29637445AA1570d7008Cf78692CdA096',
      tickLens: '0x73942976823088508a2C6c8055DF71107DB1d8db',
      v3Migrator: '0x59fF56C0c051C281d56524bf39FC737f6b566258',
    },
    tokens: {
      WHSK: { address: '0xCA8aAceEC5Db1e91B9Ed3a344bA026c4a2B3ebF6', decimals: 18, symbol: 'WHSK' },
      USDT: { address: '0x98b6173a8b7dfc52ce8bc88f1184a918a1ccaa4f', decimals: 18, symbol: 'USDT' },
      USDC: { address: '0x93f960a8dab5a541e93e6ddacd54f49a1750de81', decimals: 6, symbol: 'USDC' },
    },
    pools: {
      // USDT/WHSK fee 500 (0.05%) — pool paling aktif di testnet
      'USDT/WHSK': { address: '0xff2b7e501c870980bf5641b4a70d0f9fb0f6f6ab', token0: 'USDT', token1: 'WHSK', fee: 500 },
      // USDC/WHSK fee 10000 (1%) — pool kedua untuk deteksi arbitrage/spread
      'USDC/WHSK': { address: '0xfa887000c2d191aa5103a847b514ab0037eaea26', token0: 'USDC', token1: 'WHSK', fee: 10000 },
    },
  },
  mainnet: {
    chainId: 177,
    name: 'HSK Chain Mainnet',
    rpc: process.env.HSK_MAINNET_RPC || 'https://mainnet.hsk.xyz',
    explorer: 'https://hsk.blockscout.com',
    subgraph: 'https://graphnode.hashkeychain.net/subgraphs/name/hskswap',
    contracts: {
      factory: '0x972cA9D1662F5e029cD18327D29026532E84c742',
      swapRouter02: '0x2c16f75b95Cf1390c328aB70e2CEE7f4b80bD8F3',
      quoterV2: '0x603f70466fDdbE3F238220B9a74FFF419a2BbFDD',
      nonfungiblePositionManager: '0xDF0A9b833Db0E4CeEa103A4408f3B68e7FC0cad5',
      multicall: '0x7D0CBa43EbDD69ec2CE3B5AeAD3b0FbC796c565B',
      tickLens: '0x0BA7274A183d9f91a0387d45853613B2d626A590',
      v3Migrator: '0x4DaA3DaD4fe453767C5aeEFf2e2A15b0e85Fe62D',
    },
    tokens: {
      WHSK: { address: '0xB210D2120d57b758EE163cFfb43e73728c471Cf1', decimals: 18, symbol: 'WHSK' },
      USDT: { address: '0xf1b50ed67a9e2cc94ad3c477779e2d4cbfff9029', decimals: 6, symbol: 'USDT' },
      WETH: { address: '0xefd4bc9afd210517803f293ababd701caeecdfd0', decimals: 18, symbol: 'WETH' },
      WBTC: { address: '0x6119ca49a79f5825c8b345f8d7ac36b272565b14', decimals: 8, symbol: 'WBTC' },
    },
    pools: {
      'USDT/WHSK': { address: '0x4ff515761864e7838b0adb8b5b2b8b7a068905dc', token0: 'WHSK', token1: 'USDT', fee: 3000 },
      'USDT/WBTC': { address: '0xd9ea2ce468957ba49ccc38c4758ed6ecd561449a', token0: 'WBTC', token1: 'USDT', fee: 3000 },
    },
  },
};

const NETWORK = process.env.HSK_NETWORK || 'testnet';
const net = NETWORKS[NETWORK];
if (!net) throw new Error(`Unknown HSK_NETWORK=${NETWORK} (testnet|mainnet)`);

// Default settings — bisa diubah lewat chat / POST /api/settings
const DEFAULT_SETTINGS = {
  mode: process.env.MODE || 'paper', // 'paper' | 'live'
  network: NETWORK,
  bankrollUsd: parseFloat(process.env.BANKROLL_USD || '1000'),
  positionSizePct: parseFloat(process.env.POSITION_SIZE_PCT || '5'), // % bankroll per trade
  maxPositionPct: parseFloat(process.env.MAX_POSITION_PCT || '10'),
  stopLossPct: parseFloat(process.env.STOP_LOSS_PCT || '3'),
  takeProfitPct: parseFloat(process.env.TAKE_PROFIT_PCT || '6'),
  dailyLossLimitPct: parseFloat(process.env.DAILY_LOSS_LIMIT_PCT || '5'),
  maxTradesPerHour: parseInt(process.env.MAX_TRADES_PER_HOUR || '4', 10),
  cooldownAfterLossSec: parseInt(process.env.COOLDOWN_AFTER_LOSS_SEC || '300', 10),
  slippageBps: parseInt(process.env.SLIPPAGE_BPS || '50', 10), // 0.5%
  pollIntervalSec: parseInt(process.env.POLL_INTERVAL_SEC || '60', 10),
  riskAppetite: process.env.RISK_APPETITE || 'balanced', // conservative | balanced | aggressive
  targetAssets: (process.env.TARGET_ASSETS || 'WHSK').split(',').map((s) => s.trim().toUpperCase()),
  quoteAsset: process.env.QUOTE_ASSET || 'USDT',
  minArbSpreadPct: parseFloat(process.env.MIN_ARB_SPREAD_PCT || '0.8'),
  emaFast: 5,
  emaSlow: 20,
  twapWindowSec: 1800,
};

const RISK_PRESETS = {
  conservative: { positionSizePct: 2, stopLossPct: 2, takeProfitPct: 4, dailyLossLimitPct: 2, maxTradesPerHour: 2, minArbSpreadPct: 1.2 },
  balanced: { positionSizePct: 5, stopLossPct: 3, takeProfitPct: 6, dailyLossLimitPct: 5, maxTradesPerHour: 4, minArbSpreadPct: 0.8 },
  aggressive: { positionSizePct: 10, stopLossPct: 5, takeProfitPct: 10, dailyLossLimitPct: 10, maxTradesPerHour: 8, minArbSpreadPct: 0.5 },
  // alias lama
  moderate: { positionSizePct: 5, stopLossPct: 3, takeProfitPct: 6, dailyLossLimitPct: 5, maxTradesPerHour: 4, minArbSpreadPct: 0.8 },
};

module.exports = { NETWORKS, NETWORK, net, DEFAULT_SETTINGS, RISK_PRESETS };
