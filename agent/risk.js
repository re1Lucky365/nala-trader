// Nala Trader — risk.js
// Risk manager: SEMUA trade harus lewat checkTrade() sebelum dieksekusi.
// Aturan: max position % bankroll, stop-loss & take-profit per posisi,
// daily loss limit, max trade per jam, cooldown setelah loss, kill-switch.
const fs = require('fs');
const path = require('path');

const STOP_FILE = path.join(__dirname, 'STOP');

function killSwitchOn() {
  if (process.env.KILL_SWITCH === '1' || process.env.KILL_SWITCH === 'true') return 'env KILL_SWITCH=1';
  if (fs.existsSync(STOP_FILE)) return 'file STOP ada di agent/';
  return null;
}

// trade: { asset, side: 'BUY'|'SELL'|'ARB', usdSize, price }
// state: { positions, trades, dailyPnlUsd, equityUsd, lastLossTs, ... }
function checkTrade(trade, state, settings) {
  const reasons = [];
  const ks = killSwitchOn();
  if (ks) reasons.push(`kill-switch aktif (${ks})`);

  if (!trade || !trade.usdSize || trade.usdSize <= 0) reasons.push('ukuran trade tidak valid');
  if (trade.usdSize > (settings.maxPositionPct / 100) * settings.bankrollUsd) {
    reasons.push(`ukuran $${trade.usdSize.toFixed(2)} melebihi max position ${settings.maxPositionPct}% bankroll ($${((settings.maxPositionPct / 100) * settings.bankrollUsd).toFixed(2)})`);
  }
  if (trade.usdSize > (settings.positionSizePct / 100) * settings.bankrollUsd * 1.0001) {
    reasons.push(`ukuran $${trade.usdSize.toFixed(2)} melebihi position size setting ${settings.positionSizePct}%`);
  }
  // Daily loss limit
  const dailyLoss = Math.min(state.dailyPnlUsd || 0, 0);
  const dailyLimit = (settings.dailyLossLimitPct / 100) * settings.bankrollUsd;
  if (-dailyLoss >= dailyLimit) reasons.push(`daily loss limit tercapai: -$${(-dailyLoss).toFixed(2)} / -$${dailyLimit.toFixed(2)}`);
  // Max trade per jam (rolling 1 jam)
  const oneHourAgo = Date.now() - 3600 * 1000;
  const recent = (state.trades || []).filter((t) => new Date(t.time || t.ts).getTime() > oneHourAgo).length;
  if (recent >= settings.maxTradesPerHour) reasons.push(`max ${settings.maxTradesPerHour} trade/jam tercapai (${recent} dalam 1 jam terakhir)`);
  // Cooldown setelah loss
  if (state.lastLossTs) {
    const sinceLossSec = (Date.now() - new Date(state.lastLossTs).getTime()) / 1000;
    if (sinceLossSec < settings.cooldownAfterLossSec) {
      reasons.push(`cooldown setelah loss: ${Math.ceil(settings.cooldownAfterLossSec - sinceLossSec)} detik lagi`);
    }
  }
  // Satu posisi terbuka per aset (hindari dobel posisi yang sama)
  const openSame = (state.positions || []).find((p) => p.asset === trade.asset && p.open);
  if (openSame && trade.side !== 'ARB') reasons.push(`posisi ${trade.asset} sudah terbuka (entry $${openSame.entryPrice || openSame.entry})`);
  // Mode live tanpa wallet = tolak (executor juga menolak, defence in depth)
  if (settings.mode === 'live' && !process.env.PRIVATE_KEY) reasons.push('mode live tapi PRIVATE_KEY belum di-set');

  return { allowed: reasons.length === 0, reasons };
}

// Cek posisi terbuka terhadap stop-loss / take-profit pada harga sekarang.
// Mengembalikan daftar posisi yang harus ditutup + alasannya.
function checkExits(positions, pricesUsd, settings) {
  const exits = [];
  for (const p of positions || []) {
    if (!p.open) continue;
    const price = pricesUsd[p.asset];
    if (!price) continue;
    const dir = (p.side === 'BUY' || p.side === 'LONG') ? 1 : -1; // LONG = beli spot
    const pnlPct = ((price - p.entryPrice) / p.entryPrice) * 100 * dir;
    if (pnlPct <= -settings.stopLossPct) exits.push({ position: p, reason: 'stop-loss', pnlPct: +pnlPct.toFixed(2), price });
    else if (pnlPct >= settings.takeProfitPct) exits.push({ position: p, reason: 'take-profit', pnlPct: +pnlPct.toFixed(2), price });
  }
  return exits;
}

function applyRiskPreset(settings, appetite) {
  const { RISK_PRESETS } = require('./config');
  const preset = RISK_PRESETS[appetite];
  if (!preset) return { ok: false, error: `risk appetite tidak dikenal: ${appetite} (conservative|moderate|aggressive)` };
  return { ok: true, settings: { ...settings, riskAppetite: appetite, ...preset } };
}

module.exports = { checkTrade, checkExits, killSwitchOn, applyRiskPreset, STOP_FILE };
