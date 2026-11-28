/* Nala Trader Dashboard
 * Mengambil state dari API agent (GET /api/state, POST /api/chat, POST /api/settings).
 * Bila API belum tersedia, memakai data mock dengan struktur yang sama seperti
 * state.json agent, dan menandai jelas "DEMO DATA" di header.
 */
'use strict';

var POLL_MS = 5000;
var demoMode = false;
var state = null;
var chatBusy = false;

/* ---------------- Data mock (struktur = state.json agent) ---------------- */
function nowIso(offsetMin) {
  return new Date(Date.now() - (offsetMin || 0) * 60000).toISOString();
}

function buildMockState() {
  var curve = [];
  var base = 10000;
  for (var i = 0; i <= 24; i++) {
    base += (Math.sin(i / 3) * 18) + (Math.random() * 24 - 8);
    curve.push({ t: nowIso((24 - i) * 60), equity: Math.round(base * 100) / 100 });
  }
  return {
    status: 'RUNNING',
    mode: 'PAPER',
    network: { name: 'HSK Testnet', chainId: 133 },
    equity: 10234.56,
    startingEquity: 10000,
    pnlToday: 128.40,
    pnlTotal: 234.56,
    winRate: 0.64,
    tradesToday: 7,
    positions: [
      { pair: 'WETH/USDT', asset: 'WETH', side: 'LONG', entry: 2412.50, current: 2488.10, size: 0.42, sizeUsd: 1045.00, pnl: 31.75, pnlPct: 3.14, stopLoss: 2291.88, openedAt: nowIso(95) },
      { pair: 'WBTC/USDT', asset: 'WBTC', side: 'LONG', entry: 67480.00, current: 68120.00, size: 0.011, sizeUsd: 749.32, pnl: 7.04, pnlPct: 0.95, stopLoss: 64106.00, openedAt: nowIso(210) },
      { pair: 'WHSK/USDT', asset: 'WHSK', side: 'SHORT', entry: 0.4821, current: 0.4718, size: 2400, sizeUsd: 1132.32, pnl: 24.72, pnlPct: 2.14, stopLoss: 0.5062, openedAt: nowIso(320) }
    ],
    trades: [
      { time: nowIso(18), pair: 'WETH/USDT', side: 'LONG', size: 0.21, price: 2471.30, result: 'WIN', pnl: 18.42 },
      { time: nowIso(64), pair: 'WBTC/USDT', side: 'LONG', size: 0.008, price: 67905.00, result: 'WIN', pnl: 12.10 },
      { time: nowIso(132), pair: 'WHSK/USDT', side: 'SHORT', size: 1800, price: 0.4790, result: 'WIN', pnl: 9.86 },
      { time: nowIso(205), pair: 'WETH/USDT', side: 'SHORT', size: 0.15, price: 2430.00, result: 'LOSS', pnl: -14.60 },
      { time: nowIso(288), pair: 'WBTC/USDT', side: 'LONG', size: 0.006, price: 67210.00, result: 'WIN', pnl: 8.35 },
      { time: nowIso(390), pair: 'WHSK/USDT', side: 'LONG', size: 1500, price: 0.4755, result: 'LOSS', pnl: -6.20 }
    ],
    equityCurve: curve,
    signals: [
      { pair: 'WETH/USDT', type: 'momentum', direction: 'LONG', strength: 0.82, spreadPct: 0.42, confidence: 'HIGH', at: nowIso(4) },
      { pair: 'WBTC/USDT', type: 'mean-reversion', direction: 'LONG', strength: 0.61, spreadPct: 0.18, confidence: 'MEDIUM', at: nowIso(9) },
      { pair: 'WHSK/USDT', type: 'arbitrage', direction: 'SHORT', strength: 0.74, spreadPct: 0.87, confidence: 'HIGH', at: nowIso(12) },
      { pair: 'USDT/WETH', type: 'momentum', direction: 'SHORT', strength: 0.44, spreadPct: 0.11, confidence: 'LOW', at: nowIso(21) }
    ],
    risk: {
      maxPositionPct: 10, stopLossPct: 5, dailyLossLimitPct: 3,
      maxTradesPerHour: 5, killSwitch: false,
      dailyLossSoFarPct: 0.4, cooldownActive: false
    },
    settings: {
      positionSizePct: 5, tradeFrequencyMin: 15, riskAppetite: 'balanced',
      targets: ['WHSK', 'WETH', 'WBTC'], stopLossPct: 5, dailyLossLimitPct: 3
    },
    updatedAt: new Date().toISOString()
  };
}

/* Simulasi gerak pasar di mode demo supaya dashboard terasa hidup. */
function tickMock() {
  if (!state || !demoMode) return;
  state.positions.forEach(function (p) {
    var drift = (Math.random() - 0.48) * p.current * 0.0012;
    p.current = Math.round((p.current + drift) * 10000) / 10000;
    var dir = p.side === 'LONG' ? 1 : -1;
    p.pnl = Math.round(dir * (p.current - p.entry) * p.size * 100) / 100;
    p.pnlPct = Math.round(dir * (p.current - p.entry) / p.entry * 10000) / 100;
  });
  state.pnlToday = Math.round(state.positions.reduce(function (a, p) { return a + p.pnl; }, 0) * 100) / 100;
  state.equity = Math.round((state.startingEquity + state.pnlTotal + state.pnlToday * 0.2) * 100) / 100;
  state.equityCurve.push({ t: new Date().toISOString(), equity: state.equity });
  if (state.equityCurve.length > 40) state.equityCurve.shift();
  state.updatedAt = new Date().toISOString();
}

/* ---------------- Helpers ---------------- */
function $(id) { return document.getElementById(id); }
function money(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function signed(n) { return (n >= 0 ? '+' : '') + money(n); }
function fmtTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  } catch (e) { return iso || '—'; }
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function showBanner(msg) {
  var b = $('apiBanner');
  if (!msg) { b.classList.add('hidden'); b.textContent = ''; return; }
  b.textContent = msg;
  b.classList.remove('hidden');
}

/* ---------------- Fetch state ---------------- */
function fetchState() {
  return fetch('/api/state', { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      if (demoMode) { demoMode = false; showBanner(''); }
      state = data;
      renderAll();
    })
    .catch(function (err) {
      demoMode = true;
      if (!state) state = buildMockState();
      showBanner('🦁 Roar! Agent belum terhubung (' + err.message + '). Dashboard menampilkan DEMO DATA dari mock state — semua panel tetap jalan. Begitu server agent di port 3000 aktif, data live otomatis dipakai.');
      tickMock();
      renderAll();
    });
}

/* ---------------- Render ---------------- */
function renderAll() {
  if (!state) return;
  renderSummary();
  renderPositions();
  renderTrades();
  renderSignals();
  renderRisk();
  renderSettingsView();
  drawChart();
  $('demoBadge').classList.toggle('hidden', !demoMode);
  $('liveDot').classList.toggle('off', demoMode);
  $('liveLabel').textContent = demoMode ? 'DEMO' : 'LIVE';
  $('lastUpdated').textContent = 'Update terakhir: ' + fmtTime(state.updatedAt) + ' WIB';
}

function renderSummary() {
  $('statEquity').textContent = money(state.equity);
  var pt = $('statPnlToday');
  pt.textContent = signed(state.pnlToday);
  pt.className = 'value ' + (state.pnlToday >= 0 ? 'pos' : 'neg');
  var ptot = $('statPnlTotal');
  ptot.textContent = signed(state.pnlTotal);
  ptot.className = 'value ' + (state.pnlTotal >= 0 ? 'pos' : 'neg');
  $('statOpenPos').textContent = (state.positions || []).length;
  $('statWinRate').textContent = Math.round((state.winRate || 0) * 100) + '%';
  $('statTradesToday').textContent = state.tradesToday != null ? state.tradesToday : (state.trades || []).length;
  $('startEquity').textContent = money(state.startingEquity);

  var pill = $('pillStatus');
  pill.textContent = 'Status: ' + (state.status || '—');
  pill.classList.toggle('paused', state.status === 'PAUSED');
  var mode = $('pillMode');
  mode.textContent = 'Mode: ' + (state.mode || '—');
  mode.classList.toggle('live-mode', state.mode === 'LIVE');
  var net = state.network || {};
  $('pillNetwork').textContent = 'Jaringan: ' + (net.name || 'HSK Testnet') + ' (' + (net.chainId || 133) + ')';
}

function renderPositions() {
  var tbody = document.querySelector('#positionsTable tbody');
  var pos = state.positions || [];
  if (!pos.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty">Tidak ada posisi terbuka. Nala lagi mengintai sinyal… 🦁</td></tr>';
    return;
  }
  tbody.innerHTML = pos.map(function (p) {
    return '<tr><td><strong>' + esc(p.asset || p.pair) + '</strong><br><small>' + esc(p.pair || '') + '</small></td>' +
      '<td><span class="badge ' + p.side.toLowerCase() + '">' + esc(p.side) + '</span></td>' +
      '<td class="num">' + money(p.entry) + '</td>' +
      '<td class="num">' + money(p.current) + '</td>' +
      '<td class="num">' + p.size + ' (' + money(p.sizeUsd || 0) + ')</td>' +
      '<td class="num ' + (p.pnl >= 0 ? 'pos' : 'neg') + '">' + signed(p.pnl) + '<br><small>' + (p.pnlPct >= 0 ? '+' : '') + p.pnlPct + '%</small></td>' +
      '<td class="num">' + money(p.stopLoss) + '</td></tr>';
  }).join('');
}

function renderTrades() {
  var tbody = document.querySelector('#tradesTable tbody');
  var tr = state.trades || [];
  if (!tr.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty">Belum ada trade hari ini.</td></tr>';
    return;
  }
  tbody.innerHTML = tr.slice(0, 12).map(function (t) {
    if (t.mode === 'live' || t.txHash) {
      var pair = esc((t.asset || t.tokenIn || '') + ' → ' + (t.tokenOut || ''));
      var size = Number(t.amountIn).toFixed(4) + ' ' + esc(t.tokenIn || '');
      var tx = t.txHash ? ' <a href="https://testnet-explorer.hskchain.net/tx/' + esc(t.txHash) + '" target="_blank" rel="noopener">tx ↗</a>' : '';
      return '<tr><td>' + fmtTime(t.time) + '</td><td>' + pair + '</td>' +
        '<td><span class="badge ' + String(t.side || '').toLowerCase() + '">' + esc(t.side) + '</span></td>' +
        '<td class="num">' + size + '</td><td class="num">' + money(t.fillPrice) + '</td>' +
        '<td class="num pos">✅ LIVE' + tx + '</td></tr>';
    }
    var win = t.result === 'WIN';
    return '<tr><td>' + fmtTime(t.time) + '</td><td>' + esc(t.pair) + '</td>' +
      '<td><span class="badge ' + t.side.toLowerCase() + '">' + esc(t.side) + '</span></td>' +
      '<td class="num">' + t.size + '</td><td class="num">' + money(t.price) + '</td>' +
      '<td class="num ' + (win ? 'pos' : 'neg') + '">' + (win ? '✅ WIN ' : '❌ LOSS ') + signed(t.pnl) + '</td></tr>';
  }).join('');
}

function renderSignals() {
  var ul = $('signalList');
  var sig = state.signals || [];
  if (!sig.length) {
    ul.innerHTML = '<li class="empty">Belum ada sinyal. Nala sedang memindai pool HSKSwap…</li>';
    return;
  }
  ul.innerHTML = sig.map(function (s) {
    var typeLabel = { momentum: 'Momentum', 'mean-reversion': 'Mean-Reversion', arbitrage: 'Arbitrage' }[s.type] || s.type;
    return '<li><span><span class="pair">' + esc(s.pair) + '</span> ' +
      '<span class="badge ' + esc(s.type) + '">' + esc(typeLabel) + '</span> ' +
      '<span class="badge ' + (s.direction === 'LONG' ? 'long' : 'short') + '">' + esc(s.direction) + '</span></span>' +
      '<span class="meta">spread ' + s.spreadPct + '% · strength ' + Math.round(s.strength * 100) + '% · ' +
      '<span class="badge ' + String(s.confidence).toLowerCase() + '">' + esc(s.confidence) + '</span> · ' + fmtTime(s.at) + '</span></li>';
  }).join('');
}

function renderRisk() {
  var r = state.risk || {};
  var ul = $('riskList');
  function row(label, value, ok) {
    return '<li><span>' + label + '</span><span class="' + (ok ? 'ok' : 'warn') + '">' + value + '</span></li>';
  }
  ul.innerHTML =
    row('Max position', (r.maxPositionPct != null ? r.maxPositionPct : '—') + '% equity', true) +
    row('Stop-loss', (r.stopLossPct != null ? r.stopLossPct : '—') + '%', true) +
    row('Daily loss limit', (r.dailyLossLimitPct != null ? r.dailyLossLimitPct : '—') + '%', true) +
    row('Loss hari ini', (r.dailyLossSoFarPct != null ? r.dailyLossSoFarPct : 0) + '% / ' + (r.dailyLossLimitPct != null ? r.dailyLossLimitPct : '—') + '%',
      (r.dailyLossSoFarPct || 0) < (r.dailyLossLimitPct || 100)) +
    row('Max trade / jam', r.maxTradesPerHour != null ? r.maxTradesPerHour : '—', true) +
    row('Cooldown', r.cooldownActive ? 'AKTIF' : 'tidak aktif', !r.cooldownActive) +
    row('Kill-switch', r.killSwitch ? '⛔ AKTIF — trading dihentikan' : '✅ tidak aktif', !r.killSwitch);
  var btn = $('killSwitchBtn');
  btn.textContent = r.killSwitch ? '✅ Matikan Kill-Switch (lanjut trading)' : '⛔ Aktifkan Kill-Switch';
  btn.classList.toggle('armed', !!r.killSwitch);
}

function renderSettingsView() {
  var s = state.settings || {};
  if (document.activeElement && document.activeElement.form === $('settingsForm')) return; // jangan timpa saat user mengetik
  $('setPositionSize').value = s.positionSizePct != null ? s.positionSizePct : '';
  $('setFrequency').value = s.tradeFrequencyMin != null ? s.tradeFrequencyMin : '';
  $('setRiskAppetite').value = s.riskAppetite || 'balanced';
  document.querySelectorAll('.target-asset').forEach(function (cb) {
    cb.checked = (s.targets || []).indexOf(cb.value) !== -1;
  });
  $('setStopLoss').value = s.stopLossPct != null ? s.stopLossPct : '';
  $('setDailyLoss').value = s.dailyLossLimitPct != null ? s.dailyLossLimitPct : '';
  var appMap = { conservative: 'Konservatif', balanced: 'Seimbang', aggressive: 'Agresif' };
  $('activeSettings').textContent =
    'size ' + s.positionSizePct + '% · tiap ' + s.tradeFrequencyMin + ' mnt · ' +
    (appMap[s.riskAppetite] || s.riskAppetite) + ' · target: ' + (s.targets || []).join(', ') +
    ' · SL ' + s.stopLossPct + '% · daily loss ' + s.dailyLossLimitPct + '%';
}

/* ---------------- Grafik equity (canvas, tanpa library) ---------------- */
function drawChart() {
  var canvas = $('equityChart');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  var data = (state.equityCurve || []).map(function (p) { return p.equity; });
  if (data.length < 2) {
    ctx.fillStyle = '#8a7a74';
    ctx.font = '14px Trebuchet MS, sans-serif';
    ctx.fillText('Belum cukup data equity…', 20, H / 2);
    return;
  }
  var min = Math.min.apply(null, data), max = Math.max.apply(null, data);
  var pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  var x0 = 44, x1 = W - 12, y0 = 12, y1 = H - 28;
  function X(i) { return x0 + (x1 - x0) * i / (data.length - 1); }
  function Y(v) { return y1 - (y1 - y0) * (v - min) / (max - min); }

  // grid + label
  ctx.strokeStyle = '#f3e2ea'; ctx.lineWidth = 1;
  ctx.fillStyle = '#8a7a74'; ctx.font = '11px Trebuchet MS, sans-serif';
  for (var g = 0; g <= 3; g++) {
    var gy = y0 + (y1 - y0) * g / 3;
    ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x1, gy); ctx.stroke();
    ctx.fillText(money(max - (max - min) * g / 3), 2, gy + 4);
  }
  // area + garis
  var grad = ctx.createLinearGradient(0, y0, 0, y1);
  grad.addColorStop(0, 'rgba(255,77,141,0.35)');
  grad.addColorStop(1, 'rgba(255,210,63,0.05)');
  ctx.beginPath();
  ctx.moveTo(X(0), Y(data[0]));
  data.forEach(function (v, i) { ctx.lineTo(X(i), Y(v)); });
  ctx.lineTo(X(data.length - 1), y1); ctx.lineTo(X(0), y1); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(X(0), Y(data[0]));
  data.forEach(function (v, i) { ctx.lineTo(X(i), Y(v)); });
  ctx.strokeStyle = '#ff4d8d'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
  // titik terakhir
  var lx = X(data.length - 1), ly = Y(data[data.length - 1]);
  ctx.beginPath(); ctx.arc(lx, ly, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd23f'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = '#ff4d8d'; ctx.stroke();
  ctx.fillStyle = '#3a2e2a'; ctx.font = 'bold 12px Trebuchet MS, sans-serif';
  ctx.fillText(money(data[data.length - 1]), Math.max(x0, lx - 70), Math.max(14, ly - 10));
}

/* ---------------- Chat ---------------- */
function addMsg(text, who) {
  var log = $('chatLog');
  var div = document.createElement('div');
  div.className = 'msg ' + who;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

function sendChat(message) {
  if (!message || chatBusy) return;
  chatBusy = true;
  addMsg(message, 'user');
  var typing = addMsg('Nala lagi mikir…', 'nala typing');
  fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: message })
  })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      typing.remove();
      addMsg(data.reply || data.message || 'Roar! Aku di sini 🦁', 'nala');
      if (data.state) { state = data.state; renderAll(); }
      else fetchState();
    })
    .catch(function () {
      typing.remove();
      addMsg(mockChatReply(message), 'nala');
      if (demoMode) { tickMock(); renderAll(); }
    })
    .finally(function () { chatBusy = false; });
}

/* Penjawab chat lokal — hanya dipakai saat API agent belum tersedia (DEMO DATA).
 * Mengerti perintah berbahasa Indonesia yang sama seperti yang didukung agent. */
function mockChatReply(raw) {
  var m = raw.toLowerCase();
  var s = state.settings, r = state.risk;

  var sizeMatch = m.match(/position size[^0-9]*([0-9]+(?:[.,][0-9]+)?)\s*%/);
  if (sizeMatch) {
    var v = parseFloat(sizeMatch[1].replace(',', '.'));
    s.positionSizePct = v;
    return 'Siap! Position size diubah jadi ' + v + '% per trade. Aku langsung pakai ukuran baru ini, Roar! 🦁';
  }
  if (m.indexOf('konservatif') !== -1) {
    s.riskAppetite = 'conservative'; s.positionSizePct = 2; s.stopLossPct = 3;
    return 'Oke, mode KONSERVATIF aktif! 🛡️ Position size turun ke 2%, stop-loss 3%. Aku main aman dulu ya.';
  }
  if (m.indexOf('agresif') !== -1) {
    s.riskAppetite = 'aggressive'; s.positionSizePct = 10; s.stopLossPct = 8;
    return 'Mode AGRESIF aktif! 🔥 Position size 10%, stop-loss 8%. Gas, tapi tetap dalam batas risk ya!';
  }
  if (m.indexOf('seimbang') !== -1) {
    s.riskAppetite = 'balanced'; s.positionSizePct = 5; s.stopLossPct = 5;
    return 'Mode SEIMBANG aktif! ⚖️ Position size 5%, stop-loss 5%. Balance antara cuan dan aman.';
  }
  if (m.indexOf('pause') !== -1 || m.indexOf('jeda') !== -1 || m.indexOf('berhenti') !== -1) {
    state.status = 'PAUSED';
    return 'Trading di-PAUSE ⏸️ Posisi yang sudah terbuka tetap jalan dengan stop-loss, tapi aku tidak buka trade baru. Bilang "lanjut" kalau mau jalan lagi!';
  }
  if (m.indexOf('lanjut') !== -1 || m.indexOf('resume') !== -1 || m.indexOf('jalan lagi') !== -1) {
    state.status = 'RUNNING';
    return 'Roar! Trading dilanjutkan ▶️ Aku kembali memindai sinyal di HSKSwap.';
  }
  if (m.indexOf('target aset') !== -1 || m.indexOf('aset') !== -1) {
    var targets = ['WHSK', 'WETH', 'WBTC', 'USDT'].filter(function (a) { return m.indexOf(a.toLowerCase()) !== -1; });
    if (targets.length) {
      s.targets = targets;
      return 'Target aset diubah jadi: ' + targets.join(', ') + '. Aku cuma pantau pair itu sekarang 🎯';
    }
    return 'Target asetku sekarang: ' + (s.targets || []).join(', ') + '. Sebut asetnya ya, mis. "target aset WETH saja".';
  }
  if (m.indexOf('posisi') !== -1) {
    if (!state.positions.length) return 'Lagi tidak ada posisi terbuka. Aku sedang mengintai sinyal… 🦁';
    return 'Posisi terbukaku (' + state.positions.length + '):\n' + state.positions.map(function (p) {
      return '• ' + p.pair + ' ' + p.side + ' ' + p.size + ' @ ' + money(p.entry) + ' → ' + money(p.current) + ' | PnL ' + signed(p.pnl) + ' (' + (p.pnlPct >= 0 ? '+' : '') + p.pnlPct + '%)';
    }).join('\n');
  }
  if (m.indexOf('pnl') !== -1 || m.indexOf('profit') !== -1 || m.indexOf('cuan') !== -1 || m.indexOf('untung') !== -1) {
    return 'PnL hari ini ' + signed(state.pnlToday) + ' 💰\nPnL total ' + signed(state.pnlTotal) + '\nEquity sekarang ' + money(state.equity) + ' (awal ' + money(state.startingEquity) + ')\nWin rate ' + Math.round(state.winRate * 100) + '% dari ' + state.tradesToday + ' trade hari ini.';
  }
  var sigMatch = m.match(/sinyal\s+(weth|wbtc|whsk|usdt)/);
  if (m.indexOf('sinyal') !== -1) {
    var want = sigMatch ? sigMatch[1].toUpperCase() : null;
    var list = (state.signals || []).filter(function (sg) { return !want || sg.pair.indexOf(want) !== -1; });
    if (!list.length) return 'Belum ada sinyal untuk ' + (want || 'pair itu') + ' sekarang. Nanti aku kabari kalau muncul! ⚡';
    return 'Sinyal terbaru:\n' + list.map(function (sg) {
      return '• ' + sg.pair + ' — ' + sg.type + ' ' + sg.direction + ' (strength ' + Math.round(sg.strength * 100) + '%, spread ' + sg.spreadPct + '%, ' + sg.confidence + ')';
    }).join('\n');
  }
  if (m.indexOf('status') !== -1 || m.indexOf('kabar') !== -1) {
    return 'Statusku: ' + state.status + ' · mode ' + state.mode + ' · jaringan HSK Testnet (133).\nEquity ' + money(state.equity) + ' · PnL hari ini ' + signed(state.pnlToday) + ' · ' + state.positions.length + ' posisi terbuka. Roar! 🦁';
  }
  if (m.indexOf('kill') !== -1) {
    r.killSwitch = !r.killSwitch;
    return r.killSwitch
      ? '⛔ Kill-switch AKTIF. Semua trading baru dihentikan. Posisi terbuka tetap dijaga stop-loss-nya.'
      : '✅ Kill-switch dimatikan. Trading kembali normal, Roar!';
  }
  return 'Roar! 🦁 Aku Nala Trader, agent trading di HSKSwap.\nKamu bisa tanya: "posisi saya gimana?", "PnL hari ini?", "sinyal WETH apa?" — atau perintah: "ubah position size jadi 5%", "jadiin konservatif", "target aset WETH saja", "pause trading".';
}

/* ---------------- Settings ---------------- */
function collectSettings() {
  return {
    positionSizePct: parseFloat($('setPositionSize').value),
    tradeFrequencyMin: parseInt($('setFrequency').value, 10),
    riskAppetite: $('setRiskAppetite').value,
    targets: Array.prototype.map.call(document.querySelectorAll('.target-asset:checked'), function (cb) { return cb.value; }),
    stopLossPct: parseFloat($('setStopLoss').value),
    dailyLossLimitPct: parseFloat($('setDailyLoss').value)
  };
}

function submitSettings(ev) {
  ev.preventDefault();
  var payload = collectSettings();
  if (!payload.targets.length) {
    $('settingsMsg').textContent = 'Pilih minimal satu target aset ya!';
    return;
  }
  $('settingsMsg').textContent = 'Menyimpan…';
  fetch('/api/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      if (data.state) state = data.state;
      else if (data.settings) state.settings = data.settings;
      $('settingsMsg').textContent = '✅ Tersimpan! Nala langsung pakai pengaturan baru. Roar! 🦁';
      renderAll();
    })
    .catch(function () {
      // Mode demo: simpan ke mock state supaya perubahan langsung tercermin.
      state.settings = payload;
      state.risk.stopLossPct = payload.stopLossPct;
      state.risk.dailyLossLimitPct = payload.dailyLossLimitPct;
      $('settingsMsg').textContent = '✅ Tersimpan (DEMO DATA — API agent belum terhubung, tersimpan di mock state).';
      renderAll();
    });
}

/* ---------------- Kill-switch ---------------- */
function toggleKillSwitch() {
  var next = !(state.risk && state.risk.killSwitch);
  fetch('/api/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ killSwitch: next })
  })
    .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
    .then(function (data) {
      if (data.state) state = data.state;
      else if (data.risk) state.risk = data.risk;
      renderAll();
    })
    .catch(function () {
      state.risk.killSwitch = next;
      state.status = next ? 'PAUSED' : 'RUNNING';
      renderAll();
    });
}

/* ---------------- Init ---------------- */
document.addEventListener('DOMContentLoaded', function () {
  state = buildMockState();
  demoMode = true;
  renderAll();
  addMsg('Hai! Aku Nala 🦁 Roar! Agent trading kamu di HSKSwap. Tanya posisi, PnL, sinyal — atau suruh aku ubah pengaturan. Siap nge-trade!', 'nala');

  $('chatForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var input = $('chatInput');
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendChat(text);
  });
  document.querySelectorAll('#quickChips button').forEach(function (btn) {
    btn.addEventListener('click', function () { sendChat(btn.getAttribute('data-msg')); });
  });
  $('settingsForm').addEventListener('submit', submitSettings);
  $('killSwitchBtn').addEventListener('click', toggleKillSwitch);

  fetchState();
  setInterval(fetchState, POLL_MS);
});
