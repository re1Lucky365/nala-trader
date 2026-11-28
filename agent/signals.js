// Nala Trader — signals.js
// Signal engine: momentum (EMA cross), mean-reversion (jarak dari TWAP),
// dan deteksi arbitrage/spread antar pool (harga aset yang sama di 2 pool).
// Semua sinyal murni fungsi deterministik dari snapshot pasar + histori harga.

function ema(values, period) {
  if (values.length < period) return null;
  const k = 2 / (period + 1);
  let e = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < values.length; i++) e = values[i] * k + e * (1 - k);
  return e;
}

// Momentum: EMA cepat vs EMA lambat dari histori harga (array harga, terlama -> terbaru).
// BUY bila fast > slow (uptrend), SELL bila fast < slow. Strength = selisih relatif %.
function momentumSignal(priceHistory, fastPeriod, slowPeriod) {
  if (!priceHistory || priceHistory.length < slowPeriod + 1) {
    return { type: 'momentum', action: 'HOLD', strength: 0, reason: `butuh ${slowPeriod + 1} titik harga, baru ${priceHistory ? priceHistory.length : 0}` };
  }
  const fast = ema(priceHistory, fastPeriod);
  const slow = ema(priceHistory, slowPeriod);
  const diffPct = ((fast - slow) / slow) * 100;
  const action = diffPct > 0.15 ? 'BUY' : diffPct < -0.15 ? 'SELL' : 'HOLD';
  return {
    type: 'momentum', action, strength: Math.min(Math.abs(diffPct) * 10, 100),
    fastEma: fast, slowEma: slow, diffPct: +diffPct.toFixed(3),
    reason: `EMA${fastPeriod} ${fast.toFixed(6)} vs EMA${slowPeriod} ${slow.toFixed(6)} (${diffPct > 0 ? '+' : ''}${diffPct.toFixed(2)}%)`,
  };
}

// Mean-reversion: harga vs TWAP. Jauh di bawah TWAP -> BUY (murah), jauh di atas -> SELL.
function meanReversionSignal(price, twapPrice, thresholdPct = 1) {
  if (!twapPrice || twapPrice <= 0) {
    return { type: 'mean-reversion', action: 'HOLD', strength: 0, reason: 'TWAP belum tersedia' };
  }
  const devPct = ((price - twapPrice) / twapPrice) * 100;
  const action = devPct < -thresholdPct ? 'BUY' : devPct > thresholdPct ? 'SELL' : 'HOLD';
  return {
    type: 'mean-reversion', action, strength: Math.min(Math.abs(devPct) * 20, 100),
    price, twapPrice, devPct: +devPct.toFixed(3),
    reason: `harga ${devPct > 0 ? '+' : ''}${devPct.toFixed(2)}% dari TWAP ${twapPrice.toFixed(6)}`,
  };
}

// Arbitrage/spread: bandingkan harga aset yang sama di dua pool (mis. WHSK di
// pool USDT/WHSK vs USDC/WHSK). Spread dihitung setelah fee pool (0.05%/1%)
// + fee swap kedua arah + estimasi gas. Hanya lapor bila spread bersih > ambang.
function arbitrageSignal(prices, settings, gasCostUsd = 0.05) {
  const out = [];
  // Pasangan pool yang berbagi satu aset non-stable (WHSK) dengan stable berbeda.
  const byAsset = {};
  for (const [pairName, p] of Object.entries(prices)) {
    const base = ['USDT', 'USDC'].includes(p.token1) ? p.token0 : ['USDT', 'USDC'].includes(p.token0) ? p.token1 : null;
    if (!base) continue;
    const usd = ['USDT', 'USDC'].includes(p.token1) ? p.price : 1 / p.price;
    (byAsset[base] = byAsset[base] || []).push({ pair: pairName, priceUsd: usd, fee: p.fee, liquidity: p.liquidity });
  }
  for (const [asset, list] of Object.entries(byAsset)) {
    if (list.length < 2) continue;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j];
        const low = a.priceUsd < b.priceUsd ? a : b;
        const high = a.priceUsd < b.priceUsd ? b : a;
        const spreadPct = ((high.priceUsd - low.priceUsd) / low.priceUsd) * 100;
        const feePct = (low.fee + high.fee) / 10000; // fee pool kedua arah, dalam %
        const netPct = spreadPct - feePct - (gasCostUsd / 100) * 100 / 100; // gas ~$0.05 per $100 trade
        const tradeUsd = 100;
        const estProfitUsd = (netPct / 100) * tradeUsd - gasCostUsd;
        // Guard kredibilitas: spread > 25% antar pool hampir pasti BUKAN arb riil —
        // di testnet ini terjadi karena pool mock (USDC/WHSK) hampir mati
        // (likuiditas ~1.8e13 vs ~4.4e24 di pool USDT/WHSK) dan mock stable-nya
        // tidak $1-pegged. Tandai SUSPECT, jangan pernah jadi sinyal eksekusi.
        const thinPool = [a, b].some((x) => { try { return BigInt(x.liquidity || '0') < 10n ** 18n; } catch { return true; } });
        const suspect = spreadPct > 25 || thinPool;
        out.push({
          type: 'arbitrage', asset,
          buyPool: low.pair, sellPool: high.pair,
          buyPrice: low.priceUsd, sellPrice: high.priceUsd,
          spreadPct: +spreadPct.toFixed(3), feePct: +feePct.toFixed(3),
          netPct: +netPct.toFixed(3), estProfitUsdPer100: +estProfitUsd.toFixed(4),
          action: suspect ? 'SUSPECT' : netPct > settings.minArbSpreadPct ? 'ARB' : 'HOLD',
          reason: suspect
            ? `spread ${spreadPct.toFixed(2)}% (${low.pair} ${low.priceUsd.toFixed(6)} vs ${high.pair} ${high.priceUsd.toFixed(6)}) — TIDAK KREDIBEL, kemungkinan pool stale / mock stable tidak $1-pegged, bukan peluang eksekusi`
            : `spread ${spreadPct.toFixed(2)}% (${low.pair} ${low.priceUsd.toFixed(6)} vs ${high.pair} ${high.priceUsd.toFixed(6)}), bersih setelah fee ${netPct.toFixed(2)}%`,
        });
      }
    }
  }
  return out;
}

// Gabungkan semua sinyal untuk satu siklus. Histori harga keyed per PAIR
// (bukan per aset) supaya dua pool untuk aset yang sama tidak tercampur.
// Mengembalikan sinyal terkuat + daftar lengkap.
function evaluateSignals(snapshot, priceHistory, settings) {
  const all = [];
  for (const [pairName, p] of Object.entries(snapshot.pairs)) {
    const base = ['USDT', 'USDC'].includes(p.token1) ? p.token0 : p.token1;
    if (!settings.targetAssets.includes(base)) continue;
    const usdPrice = p.priceUsd; // harga USD dari PAIR INI, bukan harga kanonis global
    if (!usdPrice) continue;
    const hist = (priceHistory[pairName] || []).slice(-60);
    all.push({ ...momentumSignal(hist, settings.emaFast, settings.emaSlow), pair: pairName, asset: base });
    const twapUsd = p.twapPrice ? (['USDT', 'USDC'].includes(p.token1) ? p.twapPrice : 1 / p.twapPrice) : null;
    all.push({ ...meanReversionSignal(usdPrice, twapUsd), pair: pairName, asset: base });
  }
  const arbs = arbitrageSignal(snapshot.pairs, settings);
  all.push(...arbs);
  // Sinyal terkuat: ARB dulu (paling konkret), lalu momentum / mean-reversion terkuat.
  const actionable = all.filter((s) => s.action === 'BUY' || s.action === 'SELL' || s.action === 'ARB');
  actionable.sort((a, b) => (b.strength || 50) - (a.strength || 50));
  return { all, best: actionable[0] || null, ts: snapshot.ts };
}

module.exports = { ema, momentumSignal, meanReversionSignal, arbitrageSignal, evaluateSignals };
