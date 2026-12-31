// Usage: node balance.mjs [games per player] [wait|random|greedy|sensible]. Runs the simulation inside whisper.html with automated players.
import fs from 'node:fs'; import vm from 'node:vm';
const src = process.env.SIM ? fs.readFileSync(process.env.SIM, 'utf8')
  : fs.readFileSync(new URL('./whisper.html', import.meta.url), 'utf8').match(/<script id="sim">([\s\S]*?)<\/script>/)[1];
const { Sim, CONFIG } = vm.runInNewContext(src + ';({Sim,CONFIG})');
const N = +process.argv[2] || 400, only = process.argv[3];
const avg = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN;
for (const p of Object.keys(Sim.PLAYERS)) { if (only && only !== p) continue;
  const g = Array.from({ length: N }, (_, i) => Sim.autoplay('balance-' + i, p, i % 2 ? 'river' : 'hill'));
  const by = {}; for (const s of g) { const k = (s.ending.won ? 'win:' : 'lose:') + s.ending.reason; by[k] = (by[k] || 0) + 1; }
  const wins = g.filter((s) => s.ending.won), end = (s, c) => s.history.at(-1)[c];
  const other = (s) => s.target === 'river' ? 'hill' : 'river';
  console.log(p.padEnd(9), 'win ' + (100 * wins.length / N).toFixed(1) + '%', JSON.stringify(by),
    '| win day', avg(wins.map((s) => s.day)).toFixed(1), '| target trust', avg(g.map((s) => end(s, s.target).trust)).toFixed(2), 'pop', avg(g.map((s) => end(s, s.target).population)).toFixed(1),
    '| other trust', avg(g.map((s) => end(s, other(s)).trust)).toFixed(2), 'pop', avg(g.map((s) => end(s, other(s)).population)).toFixed(1),
    '| suspicion', avg(g.map((s) => s.suspicion)).toFixed(0), 'plants', avg(g.map((s) => s.plants.length)).toFixed(0));
  if (process.env.V) for (const d of [1, 5, 10, 15, 20, 25, 30, 35, 40]) { const h = g.map((s) => s.history[d]).filter(Boolean);
    console.log('   d' + d, 'n' + h.length, 'trust', avg(h.map((x, i) => x[g[i].target].trust)).toFixed(2), 'pop', avg(h.map((x, i) => x[g[i].target].population)).toFixed(1), 'food', avg(h.map((x, i) => x[g[i].target].food)).toFixed(0), 'susp', avg(h.map((x) => x.suspicion)).toFixed(0)); }
}
