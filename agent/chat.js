// Nala Trader — chat.js
// Interface percakapan untuk dashboard: jawab pertanyaan soal posisi/PnL/sinyal/
// status dalam Bahasa Indonesia santai gaya Nala JKT48, dan parse perintah
// ubah setting. Dipakai server.js (POST /api/chat).
const { applyRiskPreset } = require('./risk');

function fmtUsd(n) { return `$${Number(n || 0).toFixed(2)}`; }

function statusSummary(state, settings) {
  const open = (state.positions || []).filter((p) => p.open);
  const lines = [
    `Halo! Nala Trader lagi ${state.status || 'jalan'} di ${state.network ? state.network.name : ''} (mode ${settings.mode}). Roar!`,
    `Equity: ${fmtUsd(state.equity)} dari bankroll ${fmtUsd(state.startingEquity)} — total PnL ${fmtUsd(state.pnlTotal)} (hari ini ${fmtUsd(state.pnlToday)}).`,
    `Win rate: ${Math.round((state.winRate || 0) * 100)}%, total ${state.trades ? state.trades.length : 0} trade tercatat.`,
    open.length
      ? `Posisi terbuka (${open.length}): ` + open.map((p) => `${p.side} ${p.asset} $${p.sizeUsd} @ $${p.entry}`).join(', ')
      : 'Lagi nggak ada posisi terbuka, masih ngintip market nih.',
  ];
  if (state.lastSignal) lines.push(`Sinyal terakhir: ${state.lastSignal.type} ${state.lastSignal.action} ${state.lastSignal.asset || ''} — ${state.lastSignal.reason || ''}`);
  return lines.join('\n');
}

// Parse perintah ubah setting dari pesan user. Mengembalikan { settings, replies }.
function parseSettingsCommand(message, settings) {
  const msg = message.toLowerCase();
  const replies = [];
  let s = { ...settings };

  let m = msg.match(/position size (?:jadi |ke )?(\d+(?:[.,]\d+)?)\s*%/);
  if (m) { s.positionSizePct = parseFloat(m[1].replace(',', '.')); replies.push(`Oke, position size jadi ${s.positionSizePct}% per trade.`); }

  m = msg.match(/stop[- ]?loss (?:jadi |ke )?(\d+(?:[.,]\d+)?)\s*%/);
  if (m) { s.stopLossPct = parseFloat(m[1].replace(',', '.')); replies.push(`Stop-loss jadi ${s.stopLossPct}%.`); }

  m = msg.match(/take[- ]?profit (?:jadi |ke )?(\d+(?:[.,]\d+)?)\s*%/);
  if (m) { s.takeProfitPct = parseFloat(m[1].replace(',', '.')); replies.push(`Take-profit jadi ${s.takeProfitPct}%.`); }

  m = msg.match(/daily loss (?:limit )?(?:jadi |ke )?(\d+(?:[.,]\d+)?)\s*%/);
  if (m) { s.dailyLossLimitPct = parseFloat(m[1].replace(',', '.')); replies.push(`Daily loss limit jadi ${s.dailyLossLimitPct}%.`); }

  m = msg.match(/max trade (?:per jam )?(?:jadi |ke )?(\d+)/);
  if (m) { s.maxTradesPerHour = parseInt(m[1], 10); replies.push(`Max trade per jam jadi ${s.maxTradesPerHour}.`); }

  m = msg.match(/risk appetite (konservatif|seimbang|moderate|balanced|agresif|aggressive|conservative)/);
  if (m) {
    const map = { konservatif: 'conservative', seimbang: 'balanced', moderate: 'balanced', balanced: 'balanced', agresif: 'aggressive', aggressive: 'aggressive', conservative: 'conservative' };
    const r = applyRiskPreset(s, map[m[1]]);
    if (r.ok) { s = r.settings; replies.push(`Risk appetite jadi ${map[m[1]]} — position ${s.positionSizePct}%, stop-loss ${s.stopLossPct}%, take-profit ${s.takeProfitPct}%.`); }
  }

  m = msg.match(/target aset ([a-z0-9,\s]+?)(?: saja| aja)?(?:\.|$)/);
  if (m) {
    const assets = m[1].split(/[,\s]+/).map((x) => x.trim().toUpperCase()).filter(Boolean);
    if (assets.length) { s.targetAssets = assets; replies.push(`Target aset sekarang: ${assets.join(', ')}.`); }
  }

  m = msg.match(/interval (?:jadi |ke )?(\d+)\s*(detik|menit|second|minute)/);
  if (m) {
    const v = parseInt(m[1], 10);
    s.pollIntervalSec = m[2].startsWith('menit') || m[2].startsWith('minute') ? v * 60 : v;
    replies.push(`Interval cek market jadi ${s.pollIntervalSec} detik.`);
  }

  if (/mode (paper|live)/.test(msg)) {
    const mode = msg.match(/mode (paper|live)/)[1];
    if (mode === 'live') replies.push('Mode live cuma bisa diaktifkan lewat env MODE=live + wallet terdanai, demi keamanan nggak bisa dari chat ya.');
    else { s.mode = 'paper'; replies.push('Oke, balik ke mode paper — aman, cuma simulasi.'); }
  }
  if (/kill|berhenti|stop trading/.test(msg)) {
    replies.push('Kill-switch itu demi keamanan harus disentuh langsung: tombol kill-switch di dashboard, atau buat file STOP di folder agent/ atau set env KILL_SWITCH=1, lalu restart agent.');
  }
  return { settings: s, replies };
}

function handleChat(message, state, settings) {
  const msg = (message || '').trim();
  const lower = msg.toLowerCase();
  const parsed = parseSettingsCommand(msg, settings);
  let newSettings = parsed.settings;
  let reply = parsed.replies.join(' ');
  let pausedChanged;

  // Pause / resume trading (disimpan di state.paused oleh server.js)
  if (/pause trading|pause|jeda trading|berhenti dulu/.test(lower) && !/kill/.test(lower)) {
    pausedChanged = true;
    reply = (reply ? reply + ' ' : '') + 'Trading di-PAUSE ⏸️ Posisi yang sudah terbuka tetap dijaga stop-loss-nya, tapi aku nggak buka trade baru. Bilang "lanjut" kalau mau jalan lagi!';
  } else if (/lanjut|resume|jalan lagi|mulai lagi/.test(lower)) {
    pausedChanged = false;
    reply = (reply ? reply + ' ' : '') + 'Roar! Trading dilanjutkan ▶️ Aku kembali memindai sinyal di HSKSwap.';
  }

  if (!reply) {
    if (/posisi|position|open/.test(lower)) {
      const open = (state.positions || []).filter((p) => p.open);
      reply = open.length
        ? 'Posisi yang lagi terbuka nih: ' + open.map((p) => `${p.side} ${p.asset} $${p.sizeUsd} entry $${p.entry} (sekarang $${p.current})`).join(', ') + '.'
        : 'Lagi nggak ada posisi terbuka, market masih diobserve dulu. Roar!';
    } else if (/pnl|profit|untung|rugi|equity|saldo/.test(lower)) {
      reply = `PnL total ${fmtUsd(state.pnlTotal)} (hari ini ${fmtUsd(state.pnlToday)}), equity ${fmtUsd(state.equity)}. Win rate ${Math.round((state.winRate || 0) * 100)}%.`;
    } else if (/sinyal|signal/.test(lower)) {
      reply = state.lastSignal
        ? `Sinyal terakhir: ${state.lastSignal.type} ${state.lastSignal.action} ${state.lastSignal.asset || ''} — ${state.lastSignal.reason || ''}`
        : 'Belum ada sinyal actionable, market lagi datar-datar aja.';
    } else if (/status|kabarmu|jalan|kerja/.test(lower) || /apa kabar/.test(lower)) {
      reply = statusSummary(state, settings);
    } else if (/halo|hai|hi\b|pagi|siang|sore|malam/.test(lower)) {
      reply = 'Hai! Aku Nala Trader, agent trading-nya Nala di HSKSwap. Lagi mantau market HSK Chain nih, Roar! Tanya aja soal posisi, PnL, sinyal, atau ubah setting kayak "ubah position size jadi 5%".';
    } else if (/help|bantuan|bisa apa/.test(lower)) {
      reply = 'Aku bisa jawab posisi, PnL, sinyal, dan status. Buat ubah setting, coba: "ubah position size jadi 5%", "risk appetite konservatif", "target aset WETH saja", "stop-loss jadi 2%", atau "interval jadi 30 detik".';
    } else {
      reply = 'Hmm, aku kurang paham. Coba tanya soal posisi, PnL, sinyal, status, atau ubah setting (mis. "ubah position size jadi 5%"). Roar!';
    }
  }
  return { reply, settings: newSettings, settingsChanged: parsed.replies.length > 0, pausedChanged };
}

module.exports = { handleChat, statusSummary, parseSettingsCommand };
