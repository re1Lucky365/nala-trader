// Nala Trader — server.js
// API kecil + serve dashboard statis (dashboard/ di repo root). Port 3000 (env PORT).
// Skema state mengikuti dashboard/README.md agar dashboard langsung LIVE.
require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const { loadState, loadSettings, saveSettings, saveState } = require('./agent');
const { handleChat } = require('./chat');
const { killSwitchOn, STOP_FILE, applyRiskPreset } = require('./risk');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'dashboard')));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'nala-trader', ts: new Date().toISOString(), killSwitch: !!killSwitchOn() });
});

app.get('/api/state', (req, res) => {
  const state = loadState();
  const settings = loadSettings();
  // sinkronkan ringkasan risk/settings dari settings terbaru tanpa mengubah file
  state.risk.killSwitch = !!killSwitchOn();
  state.settings = {
    positionSizePct: settings.positionSizePct,
    tradeFrequencyMin: Math.max(1, Math.round(settings.pollIntervalSec / 60)),
    riskAppetite: settings.riskAppetite,
    targets: settings.targets || settings.targetAssets,
    stopLossPct: settings.stopLossPct,
    dailyLossLimitPct: settings.dailyLossLimitPct,
  };
  res.json(state);
});

app.get('/api/trades', (req, res) => {
  const state = loadState();
  res.json({ trades: state.trades || [], positions: state.positions || [], equityCurve: state.equityCurve || [] });
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== 'string') return res.status(400).json({ error: 'message wajib diisi' });
  const state = loadState();
  const settings = loadSettings();
  const out = handleChat(message, state, settings);
  if (out.settingsChanged) saveSettings(out.settings);
  if (out.pausedChanged !== undefined) { state.paused = out.pausedChanged; saveState(state); }
  res.json({ reply: out.reply, settingsChanged: out.settingsChanged, state: loadState() });
});

app.post('/api/settings', (req, res) => {
  const body = req.body || {};
  // Kill-switch: tulis/hapus file STOP (dipakai risk.js + agent loop)
  if (body.killSwitch === true) {
    fs.writeFileSync(STOP_FILE, `kill-switch diaktifkan via dashboard ${new Date().toISOString()}\n`);
  } else if (body.killSwitch === false) {
    if (fs.existsSync(STOP_FILE)) fs.unlinkSync(STOP_FILE);
  }
  const settings = loadSettings();
  const allowed = ['positionSizePct', 'maxPositionPct', 'stopLossPct', 'takeProfitPct', 'dailyLossLimitPct', 'maxTradesPerHour', 'cooldownAfterLossSec', 'slippageBps', 'minArbSpreadPct'];
  const next = { ...settings };
  for (const k of allowed) if (body[k] !== undefined) next[k] = body[k];
  if (body.tradeFrequencyMin !== undefined) next.pollIntervalSec = Math.max(15, Math.round(Number(body.tradeFrequencyMin)) * 60);
  if (Array.isArray(body.targets) && body.targets.length) {
    next.targets = body.targets.map((t) => String(t).toUpperCase());
    next.targetAssets = next.targets;
  }
  if (Array.isArray(body.targetAssets) && body.targetAssets.length) {
    next.targetAssets = body.targetAssets.map((t) => String(t).toUpperCase());
    next.targets = next.targetAssets;
  }
  if (body.riskAppetite) {
    const r = applyRiskPreset(next, body.riskAppetite);
    if (!r.ok) return res.status(400).json({ error: r.error });
    Object.assign(next, r.settings);
  }
  saveSettings(next);
  const state = loadState();
  state.risk.killSwitch = !!killSwitchOn();
  res.json({ ok: true, settings: next, state });
});

const PORT = parseInt(process.env.PORT || '3000', 10);
app.listen(PORT, () => console.log(`Nala Trader API + dashboard di http://localhost:${PORT} — Roar!`));
module.exports = app;
