// Nala Trader — agent.js
// Loop utama: baca market -> sinyal -> cek risk -> eksekusi (paper default)
// -> simpan state ke state.json dengan skema yang dipakai dashboard
// (lihat dashboard/README.md). Log tiap keputusan ke console + agent.log.
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { net, DEFAULT_SETTINGS } = require('./config');
const { getMarketSnapshot, getPricesFromSubgraph } = require('./market');
const { evaluateSignals } = require('./signals');
const { checkTrade, checkExits, killSwitchOn } = require('./risk');
const { execute } = require('./executor');

const STATE_FILE = path.join(__dirname, 'state.json');
const LOG_FILE = path.join(__dirname, 'agent.log');
const SETTINGS_FILE = path.join(__dirname, 'settings.json');

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\n');
}

function loadSettings() {
  let s = { ...DEFAULT_SETTINGS };
  if (fs.existsSync(SETTINGS_FILE)) {
    try { s = { ...s, ...JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8')) }; } catch { /* abaikan */ }
  }
  // normalisasi nama field untuk dashboard
  s.targets = s.targetAssets || s.targets || ['WHSK'];
  s.tradeFrequencyMin = Math.max(1, Math.round((s.pollIntervalSec || 60) / 60));
  return s;
}
function saveSettings(s) {
  const out = { ...s };
  out.targetAssets = out.targets || out.targetAssets;
  out.pollIntervalSec = Math.max(15, (out.tradeFrequencyMin || 1) * 60);
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(out, null, 2));
}

function defaultState() {
  return {
    status: 'RUNNING', mode: (DEFAULT_SETTINGS.mode || 'paper').toUpperCase(),
    network: { name: net.name, chainId: net.chainId },
    equity: DEFAULT_SETTINGS.bankrollUsd, startingEquity: DEFAULT_SETTINGS.bankrollUsd,
    pnlToday: 0, pnlTotal: 0, winRate: 0, tradesToday: 0,
    positions: [], trades: [], equityCurve: [{ t: new Date().toISOString(), equity: DEFAULT_SETTINGS.bankrollUsd }],
    signals: [], lastPricesUsd: {}, priceHistory: {},
    risk: {
      maxPositionPct: DEFAULT_SETTINGS.maxPositionPct, stopLossPct: DEFAULT_SETTINGS.stopLossPct,
      dailyLossLimitPct: DEFAULT_SETTINGS.dailyLossLimitPct, maxTradesPerHour: DEFAULT_SETTINGS.maxTradesPerHour,
      killSwitch: false, dailyLossSoFarPct: 0, cooldownActive: false,
    },
    settings: {
      positionSizePct: DEFAULT_SETTINGS.positionSizePct, tradeFrequencyMin: Math.max(1, Math.round(DEFAULT_SETTINGS.pollIntervalSec / 60)),
      riskAppetite: DEFAULT_SETTINGS.riskAppetite, targets: DEFAULT_SETTINGS.targetAssets,
      stopLossPct: DEFAULT_SETTINGS.stopLossPct, dailyLossLimitPct: DEFAULT_SETTINGS.dailyLossLimitPct,
    },
    dailyDate: new Date().toISOString().slice(0, 10),
    lastLossTs: null, paused: false, wins: 0, losses: 0,
    startedAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    lastSignal: null, lastCycle: null,
  };
}

function loadState() {
  if (fs.existsSync(STATE_FILE)) {
    try {
      const s = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
      // migrasi state lama (skema pra-dashboard) bila perlu
      if (s.equityUsd !== undefined && s.equity === undefined) {
        const d = defaultState();
        d.equity = s.equityUsd; d.pnlTotal = s.totalPnlUsd || 0; d.pnlToday = s.dailyPnlUsd || 0;
        d.wins = s.wins || 0; d.losses = s.losses || 0;
        d.positions = s.positions || []; d.trades = s.trades || [];
        d.equityCurve = (s.equityCurve || []).map((p) => ({ t: p.ts, equity: p.equityUsd }));
        d.priceHistory = s.priceHistory || {}; d.lastLossTs = s.lastLossTs || null;
        return d;
      }
      return { ...defaultState(), ...s };
    } catch { /* reset */ }
  }
  return defaultState();
}
function saveState(state) {
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

function resetDailyIfNeeded(state) {
  const today = new Date().toISOString().slice(0, 10);
  if (state.dailyDate !== today) { state.dailyDate = today; state.pnlToday = 0; state.tradesToday = 0; }
}

function syncDerived(state, settings) {
  const total = state.wins + state.losses;
  state.winRate = total ? +(state.wins / total).toFixed(2) : 0;
  state.tradesToday = (state.trades || []).filter((t) => (t.time || t.ts || '').slice(0, 10) === state.dailyDate).length;
  state.risk = {
    maxPositionPct: settings.maxPositionPct, stopLossPct: settings.stopLossPct,
    dailyLossLimitPct: settings.dailyLossLimitPct, maxTradesPerHour: settings.maxTradesPerHour,
    killSwitch: !!killSwitchOn(),
    dailyLossSoFarPct: +(Math.max(0, -state.pnlToday) / settings.bankrollUsd * 100).toFixed(2),
    cooldownActive: state.lastLossTs ? (Date.now() - new Date(state.lastLossTs).getTime()) / 1000 < settings.cooldownAfterLossSec : false,
  };
  state.settings = {
    positionSizePct: settings.positionSizePct, tradeFrequencyMin: Math.max(1, Math.round(settings.pollIntervalSec / 60)),
    riskAppetite: settings.riskAppetite, targets: settings.targets || settings.targetAssets,
    stopLossPct: settings.stopLossPct, dailyLossLimitPct: settings.dailyLossLimitPct,
  };
  state.mode = (settings.mode || 'paper').toUpperCase();
  state.status = killSwitchOn() ? 'PAUSED' : state.paused ? 'PAUSED' : 'RUNNING';
}

// Tutup posisi LONG (jual kembali ke quote asset). Mengembalikan PnL USD.
function closePosition(state, pos, price, reason, mode) {
  const pnlUsd = ((price - pos.entry) / pos.entry) * pos.sizeUsd;
  pos.open = false; pos.current = price; pos.pnl = +pnlUsd.toFixed(2);
  pos.pnlPct = +(((price - pos.entry) / pos.entry) * 100).toFixed(2);
  pos.closedAt = new Date().toISOString(); pos.exitReason = reason;
  state.pnlTotal += pnlUsd; state.pnlToday += pnlUsd; state.equity += pnlUsd;
  if (pnlUsd >= 0) state.wins++; else { state.losses++; state.lastLossTs = new Date().toISOString(); }
  state.trades.push({
    time: pos.closedAt, pair: pos.pair, asset: pos.asset, side: 'SHORT',
    size: pos.size, price, result: pnlUsd >= 0 ? 'WIN' : 'LOSS', pnl: +pnlUsd.toFixed(2),
    reason, mode,
  });
  return pnlUsd;
}

async function runCycle(state, settings) {
  resetDailyIfNeeded(state);
  const cycle = { ts: new Date().toISOString(), actions: [] };
  let snapshot;
  try {
    snapshot = await getMarketSnapshot(settings);
  } catch (e) {
    log(`market RPC gagal: ${e.message.slice(0, 160)} — coba subgraph`);
    try {
      const pools = await getPricesFromSubgraph();
      snapshot = { network: net.name, chainId: net.chainId, ts: new Date().toISOString(), pairs: {}, pricesUsd: {}, errors: ['rpc gagal, harga dari subgraph'] };
      for (const p of pools) {
        if (p.token0.symbol === 'WHSK' || p.token1.symbol === 'WHSK') {
          const stable = p.token0.symbol === 'WHSK' ? p.token1.symbol : p.token0.symbol;
          if (['USDT', 'USDC'].includes(stable)) {
            const usd = p.token0.symbol === 'WHSK' ? 1 / parseFloat(p.token0Price) : parseFloat(p.token1Price);
            if (usd > 0) {
              snapshot.pricesUsd.WHSK = usd;
              snapshot.pairs[`${stable}/WHSK`] = { token0: 'WHSK', token1: stable, price: usd, priceUsd: usd, fee: 500, twapPrice: null };
            }
          }
        }
      }
      log(`subgraph OK: harga WHSK $${snapshot.pricesUsd.WHSK}`);
    } catch (e2) {
      log(`subgraph juga gagal: ${e2.message.slice(0, 120)} — siklus dilewati`);
      state.status = 'PAUSED';
      return cycle;
    }
  }
  state.lastPricesUsd = snapshot.pricesUsd || {};

  // Update histori harga PER PAIR (maks 200 titik) — harga USD pair itu sendiri.
  for (const [pairName, p] of Object.entries(snapshot.pairs || {})) {
    if (!p || !p.priceUsd || p.priceUsd <= 0) continue;
    (state.priceHistory[pairName] = state.priceHistory[pairName] || []).push(p.priceUsd);
    if (state.priceHistory[pairName].length > 200) state.priceHistory[pairName].shift();
  }

  // Update harga berjalan + PnL posisi terbuka (harga dari pair posisi itu sendiri)
  for (const p of state.positions) {
    if (!p.open) continue;
    const pairState = (snapshot.pairs || {})[p.pair];
    const price = pairState && pairState.priceUsd ? pairState.priceUsd : snapshot.pricesUsd[p.asset];
    if (!price) continue;
    p.current = price;
    p.pnl = +(((price - p.entry) / p.entry) * p.sizeUsd).toFixed(2);
    p.pnlPct = +(((price - p.entry) / p.entry) * 100).toFixed(2);
  }

  // 1) Exit: stop-loss / take-profit
  const exits = checkExits(
    state.positions.map((p) => ({ ...p, entryPrice: p.entry })),
    snapshot.pricesUsd || {}, settings
  );
  for (const ex of exits) {
    const pos = state.positions.find((p) => p.open && p.asset === ex.position.asset);
    if (!pos) continue;
    const pnlUsd = closePosition(state, pos, ex.price, ex.reason, settings.mode);
    cycle.actions.push(`EXIT ${pos.asset} (${ex.reason}) PnL $${pnlUsd.toFixed(2)}`);
    log(`EXIT ${pos.asset} ${ex.reason} @ $${ex.price} PnL $${pnlUsd.toFixed(2)}`);
  }

  // 2) Sinyal — simpan daftarnya untuk dashboard
  const sig = evaluateSignals(snapshot, state.priceHistory, settings);
  state.lastSignal = sig.best;
  state.signals = (sig.all || []).slice(0, 8).map((s) => ({
    pair: s.pair || `${s.asset || ''}/${settings.quoteAsset}`,
    type: s.type, direction: s.action === 'BUY' || s.action === 'ARB' ? 'LONG' : s.action === 'SELL' ? 'SHORT' : 'HOLD',
    strength: Math.round((s.strength || 0)) / 100,
    spreadPct: s.spreadPct != null ? s.spreadPct : (s.devPct != null ? Math.abs(s.devPct) : 0),
    confidence: (s.strength || 0) >= 60 ? 'HIGH' : (s.strength || 0) >= 30 ? 'MEDIUM' : 'LOW',
    at: new Date().toISOString(),
  }));
  if (sig.best) log(`sinyal: ${sig.best.type} ${sig.best.action} ${sig.best.asset || ''} — ${sig.best.reason}`);
  else log('sinyal: HOLD (tidak ada sinyal actionable)');

  // 3) Eksekusi (spot LONG saja; SELL menutup posisi LONG yang ada)
  if (!state.paused && !killSwitchOn() && sig.best) {
    if (sig.best.action === 'BUY') {
      const asset = sig.best.asset;
      const pairState = (snapshot.pairs || {})[sig.best.pair];
      const price = pairState && pairState.priceUsd ? pairState.priceUsd : snapshot.pricesUsd[asset];
      const trade = {
        asset, side: 'BUY', usdSize: (settings.positionSizePct / 100) * settings.bankrollUsd,
        price, pair: sig.best.pair,
      };
      const verdict = checkTrade(trade, { ...state, positions: state.positions, trades: state.trades, dailyPnlUsd: state.pnlToday, lastLossTs: state.lastLossTs }, settings);
      if (!verdict.allowed) {
        log(`TOLAK BUY ${asset}: ${verdict.reasons.join(' | ')}`);
        cycle.actions.push(`REJECT BUY ${asset}: ${verdict.reasons.join('; ')}`);
      } else {
        try {
          const fill = await execute(trade, settings, state);
          const size = trade.usdSize / fill.fillPrice;
          const pos = {
            pair: `${asset}/${settings.quoteAsset}`, asset, side: 'LONG', entry: fill.fillPrice,
            current: fill.fillPrice, size: +size.toFixed(6), sizeUsd: trade.usdSize,
            pnl: 0, pnlPct: 0, stopLoss: +(fill.fillPrice * (1 - settings.stopLossPct / 100)).toFixed(6),
            openedAt: fill.ts, open: true, mode: fill.mode, txHash: fill.txHash, signal: sig.best.type,
          };
          state.positions.push(pos);
          state.trades.push({
            time: fill.ts, pair: pos.pair, asset, side: 'LONG', size: pos.size,
            price: fill.fillPrice, result: 'OPEN', pnl: 0, reason: `signal:${sig.best.type}`,
            mode: fill.mode, txHash: fill.txHash,
          });
          cycle.actions.push(`OPEN LONG ${asset} $${trade.usdSize} @ $${fill.fillPrice.toFixed(6)} (${fill.mode})`);
          log(`OPEN LONG ${asset} $${trade.usdSize} @ $${fill.fillPrice.toFixed(6)} mode=${fill.mode}${fill.txHash ? ' tx=' + fill.txHash : ''}`);
        } catch (e) {
          log(`eksekusi GAGAL BUY ${asset}: ${e.message.slice(0, 200)}`);
          cycle.actions.push(`EXEC-FAIL BUY ${asset}: ${e.message.slice(0, 120)}`);
        }
      }
    } else if (sig.best.action === 'SELL') {
      const pos = state.positions.find((p) => p.open && p.asset === sig.best.asset);
      if (pos) {
        const pairState = (snapshot.pairs || {})[pos.pair];
        const price = pairState && pairState.priceUsd ? pairState.priceUsd : snapshot.pricesUsd[pos.asset];
        const pnlUsd = closePosition(state, pos, price, 'signal:sell', settings.mode);
        cycle.actions.push(`EXIT ${pos.asset} (signal SELL) PnL $${pnlUsd.toFixed(2)}`);
        log(`EXIT ${pos.asset} signal SELL @ $${price} PnL $${pnlUsd.toFixed(2)}`);
      } else {
        log(`sinyal SELL ${sig.best.asset} tapi tidak ada posisi — dilewati (spot, tanpa short)`);
      }
    } else if (sig.best.action === 'ARB') {
      log(`ARB terdeteksi ${sig.best.asset}: ${sig.best.reason} — est profit $${sig.best.estProfitUsdPer100}/$100. (Eksekusi arb dua kaki belum diaktifkan; dicatat sebagai sinyal.)`);
      cycle.actions.push(`ARB-SIGNAL ${sig.best.asset}: ${sig.best.reason}`);
    }
  } else if (state.paused) {
    log('agent di-pause — siklus hanya update harga, tidak buka trade baru');
  }

  state.equityCurve.push({ t: cycle.ts, equity: +state.equity.toFixed(2) });
  if (state.equityCurve.length > 500) state.equityCurve.shift();
  state.lastCycle = cycle;
  syncDerived(state, settings);
  return cycle;
}

async function main() {
  const settings = loadSettings();
  const state = loadState();
  const maxCycles = parseInt(process.env.MAX_CYCLES || '0', 10); // 0 = selamanya
  log(`Nala Trader mulai — network=${net.name} (chain ${net.chainId}) mode=${settings.mode} bankroll=$${settings.bankrollUsd} Roar!`);
  let n = 0;
  while (true) {
    try { await runCycle(state, settings); } catch (e) { log(`siklus error: ${e.message.slice(0, 200)}`); }
    saveState(state);
    n++;
    if (maxCycles && n >= maxCycles) { log(`selesai ${n} siklus (MAX_CYCLES=${maxCycles})`); break; }
    await new Promise((r) => setTimeout(r, settings.pollIntervalSec * 1000));
  }
}

if (require.main === module) main();
module.exports = { loadState, loadSettings, saveSettings, saveState, runCycle, STATE_FILE };
