# Nala Trader — Dashboard

Dashboard web untuk **Nala Trader**, AI agent trading otonom di HSKSwap
(Track 1 AI Agent Trading, DoraHacks HSK Chain Horizon Seoul).
Tema Nala JKT48: ceria, maskot singa 🦁 Roar, pink + kuning + putih.
Semua aset visual dibuat sendiri (CSS/SVG/emoji) — tanpa foto member atau
aset berhak cipta.

## Cara membuka

Dashboard ini file statis murni (HTML/CSS/JS, tanpa build step) dan diserve
oleh `server.js` agent dari folder ini.

```bash
# 1. Jalankan server agent (menyajikan dashboard + API di port 3000)
cd ~/workspace/hsk-hackathon/nala-trader/agent
node server.js

# 2. Buka di browser
http://localhost:3000/
```

Untuk pengembangan / uji tampilan tanpa agent, bisa pakai server statis apa pun:

```bash
cd ~/workspace/hsk-hackathon/nala-trader/dashboard
python3 -m http.server 8080
# buka http://localhost:8080/
```

> Saat API agent belum tersedia, dashboard otomatis memakai **data mock**
> (struktur sama seperti `state.json` agent) dan menampilkan badge
> **DEMO DATA** + banner penjelasan di atas. Begitu server agent aktif,
> data live langsung dipakai tanpa perlu refresh manual.

## Struktur file

| File | Isi |
|---|---|
| `index.html` | Single page: header, ringkasan, equity chart, posisi, sinyal, riwayat trade, risk, chat, settings |
| `styles.css` | Tema Nala (pink/kuning), layout grid responsif, tanpa framework |
| `app.js` | Polling state, render semua panel, grafik canvas, chat, settings, fallback mock |
| `README.md` | Dokumen ini |

## Endpoint API yang dipakai

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/state` | Seluruh state agent: status, mode, equity, PnL, posisi, trade, equity curve, sinyal, risk, settings. Dipoll tiap 5 detik. |
| `GET` | `/api/trades` | Riwayat trade (dipakai bila state tidak menyertakan `trades`). |
| `POST` | `/api/chat` | Body `{ "message": "..." }` → `{ "reply": "...", "state"? }`. Tanya posisi/PnL/sinyal atau perintah ubah setting / pause. |
| `POST` | `/api/settings` | Body `{ positionSizePct, tradeFrequencyMin, riskAppetite, targets, stopLossPct, dailyLossLimitPct, killSwitch? }` → state/settings terbaru. |
| `GET` | `/api/health` | Health check agent (dipakai untuk membedakan "API mati" dari "state kosong"). |

## Bentuk state yang diharapkan (`GET /api/state`)

```json
{
  "status": "RUNNING",
  "mode": "PAPER",
  "network": { "name": "HSK Testnet", "chainId": 133 },
  "equity": 10234.56, "startingEquity": 10000,
  "pnlToday": 128.40, "pnlTotal": 234.56,
  "winRate": 0.64, "tradesToday": 7,
  "positions": [
    { "pair": "WETH/USDT", "asset": "WETH", "side": "LONG",
      "entry": 2412.50, "current": 2488.10, "size": 0.42, "sizeUsd": 1045.00,
      "pnl": 31.75, "pnlPct": 3.14, "stopLoss": 2291.88, "openedAt": "2026-11-28T03:00:00Z" }
  ],
  "trades": [
    { "time": "...", "pair": "WETH/USDT", "side": "LONG",
      "size": 0.21, "price": 2471.30, "result": "WIN", "pnl": 18.42 }
  ],
  "equityCurve": [ { "t": "...", "equity": 10000 }, "..." ],
  "signals": [
    { "pair": "WETH/USDT", "type": "momentum", "direction": "LONG",
      "strength": 0.82, "spreadPct": 0.42, "confidence": "HIGH", "at": "..." }
  ],
  "risk": {
    "maxPositionPct": 10, "stopLossPct": 5, "dailyLossLimitPct": 3,
    "maxTradesPerHour": 5, "killSwitch": false,
    "dailyLossSoFarPct": 0.4, "cooldownActive": false
  },
  "settings": {
    "positionSizePct": 5, "tradeFrequencyMin": 15, "riskAppetite": "balanced",
    "targets": ["WHSK", "WETH", "WBTC"], "stopLossPct": 5, "dailyLossLimitPct": 3
  },
  "updatedAt": "2026-11-28T04:40:00Z"
}
```

Nilai `type` sinyal yang dikenali: `momentum`, `mean-reversion`, `arbitrage`.
Nilai `riskAppetite`: `conservative` / `balanced` / `aggressive`.

## Fitur

- **Ringkasan**: equity, PnL hari ini & total, posisi terbuka, win rate, status agent, mode PAPER/LIVE, jaringan HSK Testnet 133.
- **Equity curve**: grafik canvas (tanpa library eksternal — tetap jalan offline).
- **Posisi & riwayat trade**: tabel lengkap dengan badge LONG/SHORT dan WIN/LOSS.
- **Sinyal live**: momentum / mean-reversion / arbitrage + spread %, strength, confidence.
- **Risk**: batas aktif + status kill-switch (tombol toggle).
- **Chat**: tanya posisi/PnL/sinyal, perintah ubah setting, pause/resume — via `POST /api/chat`, plus quick-action chips.
- **Settings**: position size, frekuensi, risk appetite, target aset, stop-loss, daily loss limit — via `POST /api/settings`, langsung tercermin di state.
- **Auto-refresh** tiap 5 detik, indikator LIVE berkedip, timestamp update terakhir, dan pesan ramah (bukan halaman blank) bila API error.
