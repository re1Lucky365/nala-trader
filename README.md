# Nala Trader 🦁 Roar!

AI trading agent otonom di **HSKSwap** (Uniswap V3 fork di HSK Chain) — **Track 1 AI Agent Trading, DoraHacks HSK Chain Horizon Hackathon Seoul**.

- Deadline submit: **3 Des 2026, 13:00 KST (= 11:00 WIB)** · Demo Day 5 Des · Winners 6 Des
- Hadiah Track 1: 1st $3.000 / 2nd $2.000 / 3rd $1.000 USDT
- Demo video + Git link dibutuhkan saat submit (langkah terpisah, bukan di repo ini)

## Arsitektur

```
nala-trader/
├── agent/        Node.js + ethers v6 — market, sinyal, risk, eksekutor, API, chat
│   ├── config.js     alamat kontrak + token + setting (testnet & mainnet)
│   ├── market.js     harga live: QuoterV2 + pool slot0/TWAP, fallback subgraph
│   ├── signals.js    momentum (EMA cross), mean-reversion (vs TWAP), arbitrage/spread
│   ├── risk.js       max position, stop-loss/TP, daily loss limit, max trade/jam,
│   │                 cooldown setelah loss, kill-switch (file STOP / env)
│   ├── executor.js   swap via SwapRouter02 exactInputSingle; mode paper & live
│   ├── agent.js      loop utama → state.json + agent.log
│   ├── chat.js       jawab posisi/PnL/sinyal + parse perintah ubah setting (gaya Nala)
│   ├── server.js     Express API port 3000 + serve dashboard
│   ├── create-wallet.js / check-balance.js
│   └── .env.example / .env (gitignored, wallet test hackathon)
├── contracts/    Hardhat — NalaVault.sol (vault dana + agent role + batas per-trade + pause)
├── dashboard/    Web UI tema Nala JKT48 (dibangun Builder B): ringkasan, equity chart,
│                 posisi, sinyal live, risk + kill-switch, chat, settings
└── README.md     (file ini)
```

Alur tiap siklus: `market` baca harga → `signals` nilai peluang → `risk` vetting
(SEMUAA trade wajib lolos) → `executor` swap (paper = simulasi di harga quoter) →
state disimpan ke `agent/state.json`, dashboard poll `/api/state` tiap 5 detik.

## Alamat kontrak (terverifikasi 28 Nov 2026)

### HSK Chain Testnet (chain 133) — ✅ ketemu!
Sumber: `@hskswap/sdk-core` v1.0.3 `CHAIN_TO_ADDRESSES_MAP`, dikonfirmasi on-chain
(`Factory.getPool(USDT, WHSK, 500)` → `0xff2b…f6ab`, cocok dengan subgraph testnet).

| Kontrak | Alamat |
|---|---|
| Factory | `0x2dC2c21D1049F786C535bF9d45F999dB5474f3A0` |
| SwapRouter02 | `0xa6914E66690c6794244B5f66a09eAEbf66254237` |
| QuoterV2 | `0x73820d9eE5Bf1BfcD429580320FC7A374E8fa1cC` |
| NonfungiblePositionManager | `0x73dEc6bfa6751509b08480bd97f54b874E3b20e8` |
| Multicall | `0x47F625Ec29637445AA1570d7008Cf78692CdA096` |
| TickLens | `0x73942976823088508a2C6c8055DF71107DB1d8db` |
| WHSK | `0xCA8aAceEC5Db1e91B9Ed3a344bA026c4a2B3ebF6` |
| USDT (testnet, 18 des) | `0x98b6173a8b7dfc52ce8bc88f1184a918a1ccaa4f` |
| USDC (testnet, 6 des) | `0x93f960a8dab5a541e93e6ddacd54f49a1750de81` |
| Pool USDT/WHSK (fee 500) | `0xff2b7e501c870980bf5641b4a70d0f9fb0f6f6ab` |
| Pool USDC/WHSK (fee 10000) | `0xfa887000c2d191aa5103a847b514ab0037eaea26` |

Testnet **tidak punya WETH/WBTC** — pair testnet hanya USDT/WHSK & USDC/WHSK.
Harga live terverifikasi 28 Nov 2026 ~11:50 WIB: **1 WHSK ≈ $78,10**
(quoter: 1 USDT → 0,0128 WHSK; 1 WHSK → 77,9 USDT; likuiditas pool ~4,4e24).

> ⚠️ Pool USDC/WHSK hampir mati (likuiditas ~1,8e13, harga implisit WHSK $0,0026 —
> mock USDC tidak $1-pegged / stale). Agent menandai spread antar pool ini sebagai
> `SUSPECT` (bukan peluang arb yang bisa dieksekusi). Harga kanonis selalu dari
> pair USDT (quote asset).

### HSK Chain Mainnet (chain 177)

| Kontrak | Alamat |
|---|---|
| Factory | `0x972cA9D1662F5e029cD18327D29026532E84c742` |
| SwapRouter02 | `0x2c16f75b95Cf1390c328aB70e2CEE7f4b80bD8F3` |
| QuoterV2 | `0x603f70466fDdbE3F238220B9a74FFF419a2BbFDD` |
| WHSK | `0xB210D2120d57b758EE163cFfb43e73728c471Cf1` |
| USDT (6 des) | `0xf1b50ed67a9e2cc94ad3c477779e2d4cbfff9029` |
| WETH | `0xefd4bc9afd210517803f293ababd701caeecdfd0` |
| WBTC (8 des) | `0x6119ca49a79f5825c8b345f8d7ac36b272565b14` |
| Pool USDT/WHSK (fee 3000) | `0x4ff515761864e7838b0adb8b5b2b8b7a068905dc` |
| Pool USDT/WBTC (fee 3000) | `0xd9ea2ce468957ba49ccc38c4758ed6ecd561449a` |

RPC: testnet `https://testnet.hsk.xyz`, mainnet `https://mainnet.hsk.xyz`.
Explorer: `https://testnet-explorer.hskchain.net`, `https://hsk.blockscout.com`.
Faucet: `https://faucet.hsk.xyz`.

## Cara menjalankan

### 1. Agent — paper mode (default, aman, tanpa dana)

```bash
cd agent
npm install          # sudah terinstal: ethers v6, express, dotenv
node agent.js        # loop tiap 60 detik (POLL_INTERVAL_SEC), state → state.json
# uji 3 siklus saja:
MAX_CYCLES=3 POLL_INTERVAL_SEC=5 node agent.js
```

### 2. Dashboard + API

```bash
cd agent
node server.js       # http://localhost:3000/ (dashboard + API)
```

| Endpoint | Fungsi |
|---|---|
| `GET /api/health` | health check + status kill-switch |
| `GET /api/state` | seluruh state (skema di `dashboard/README.md`) |
| `GET /api/trades` | riwayat trade + posisi + equity curve |
| `POST /api/chat` | `{ "message": "..." }` → `{ "reply": "...", "state" }` |
| `POST /api/settings` | ubah setting / kill-switch `{ killSwitch: true }` |

### 3. Live testnet (butuh faucet dulu)

```bash
cd agent
npm run wallet            # buat wallet hackathon → .env (mode 600). HANYA alamat yang dicatat.
# Minta testnet HSK di https://faucet.hsk.xyz untuk alamat wallet di atas
npm run balance           # cek saldo (HSK + WHSK/USDT/USDC)
MODE=live node agent.js   # kirim tx sungguhan via SwapRouter02 testnet
```

**Wallet test hackathon: `0x5Caa120eb3604783f04643409C3b86AE35da9Fa8`**
Saldo 28 Nov 2026 ~11:47 WIB: **0 HSK** — faucet belum diklaim (butuh klik web,
tidak bisa dilakukan builder). Private key hanya di `agent/.env` (gitignored,
tidak pernah di-print).

### 4. Smart contract

```bash
cd contracts
npm install
npx hardhat test         # 7 test lolos
npx hardhat run scripts/deploy.js --network hskTestnet   # butuh wallet terdanai faucet
```

Deploy script memakai router testnet + `MAX_TRADE_USD` / `MAX_TRADE_BPS` (default
50 / 1000 = 10%). Setelah deploy: `setAgent(<alamat wallet agent>)` sebagai owner,
lalu deposit token ke vault. **Jangan deploy ke mainnet tanpa persetujuan.**

## Risk controls

- **Max position** 10% bankroll, **position size** default 5% per trade.
- **Stop-loss** 3% & **take-profit** 6% per posisi (preset: konservatif 2/4%,
  seimbang 5/3/6% — default, agresif 10/5/10%).
- **Daily loss limit** 5% bankroll — trading berhenti bila tercapai.
- **Max 4 trade/jam**, **cooldown 5 menit setelah loss**.
- **Kill-switch**: file `agent/STOP`, env `KILL_SWITCH=1`, atau tombol di dashboard
  (→ `POST /api/settings { killSwitch: true }`).
- Satu posisi terbuka per aset; spot LONG saja (tanpa short/leverage).
- Semua trade melewati `risk.checkTrade()`; semua swap vault hanya via
  `NalaVault.swapViaRouter` (hanya role AGENT, hanya ke router HSKSwap,
  dibatasi `maxTradeUsd` + `maxTradeBps`, bisa di-pause owner).

## Chat dengan Nala (dashboard / `POST /api/chat`)

Tanya: "posisi saya gimana?", "PnL hari ini berapa?", "sinyal apa?", "status".
Perintah: "ubah position size jadi 5%", "risk appetite konservatif",
"target aset WETH saja", "stop-loss jadi 2%", "interval jadi 30 detik",
"pause trading" / "lanjut". Mode live tidak bisa diaktifkan dari chat
(demi keamanan, hanya lewat env).

## Hasil test (28 Nov 2026)

- `npx hardhat test`: **7 passing** (role agent, guard maxTradeUsd/maxTradeBps,
  pause, rescue/setLimits owner-only, deposit+event).
- Agent paper 3 siklus (live RPC testnet): state.json terisi, harga WHSK $78,10
  (live quoter), sinyal mean-reversion dev 0,004% dari TWAP → HOLD, arb antar
  pool ditandai SUSPECT (pool USDC stale) — tidak ada false trade.
- Jalur trade teruji terpisah: paper fill $50 → 0,639 WHSK @ $78,24 (quoter live);
  take-profit +7% ✅, stop-loss −4% ✅, trade $5.000 ditolak (oversize) ✅.
- **LIVE TESTNET 28 Nov 2026 ~12:05 WIB — BERHASIL ✅**
  - Faucet: 0,1 HSK (tx 0x84135168…).
  - Executor live: SELL 0,012835797 WHSK → 1,002001017 USDT @ $78,06,
    tx 0xff31403e2a99e2bbbd290315f2c3219026220aa7d3f26d9d92da143dee72b8e0
    (block 36327764, status 1). Script: `agent/live-swap-test.js`.
  - NalaVault v2 **0xe3039cE9692f060c4C9b603c027d3896e43D3415**
    (tx deploy 0x2cb9cc9deae4cdb7d6da865b014c99f4b1c78d75ca6bfe4af86c25faf71e32a3):
    setAgent + deposit 0,01 WHSK + swapViaRouter 0,001 WHSK → 0,07806 USDT,
    tx 0xb724928d09ab1469d0942666887008aab19061593966da2cd78a02a501df560b
    (block 36327792, status 1). Script: `contracts/scripts/vault-live-test.js`.
  - ⚠️ Router testnet memakai exactInputSingle struct 7 field TANPA deadline
    (selector 0x04e45aaf, bukan standar 0x414bf389) — executor + vault sudah
    diperbaiki. Sebelum deploy mainnet, verifikasi selector router mainnet.
- API: `/api/health`, `/api/state`, `/api/trades`, `/api/chat` (posisi, ubah
  setting, risk appetite), `/api/settings`, kill-switch on/off (file STOP
  dibuat/dihapus) — semua ✅. Dashboard tersaji HTTP 200.

## Yang belum / blocker

- [x] ~~Faucet + deploy NalaVault + bukti live swap~~ — selesai 28 Nov ~12:05 WIB
      (vault v2 0xe3039cE9692f060c4C9b603c027d3896e43D3415, swap tx 0xff31403e… + 0xb724928d…).
- [ ] Git repo lokal init + commit (belum dilakukan — jangan push ke GitHub
      tanpa konfirmasi).
- [ ] Demo video (voice perempuan, desain versi Nala) — kirim ke Aan dulu untuk
      review, baru submit DoraHacks.
- [ ] Testnet subgraph agak stale (harga USDT/WHSK subgraph $0,0128 vs live $78,10)
      — agent memakai RPC/quoter sebagai sumber utama, subgraph hanya fallback.
