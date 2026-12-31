// Usage: node park-balance.mjs [games]. Plays the game inside park.html with automated players.
import fs from 'node:fs'; import vm from 'node:vm';
const src = process.env.SIM ? fs.readFileSync(process.env.SIM, 'utf8') : fs.readFileSync(new URL('./park.html', import.meta.url), 'utf8').match(/<script id="sim">([\s\S]*?)<\/script>/)[1];
const { Park, CONFIG } = vm.runInNewContext(src + ';({Park,CONFIG})');
const N = +process.argv[2] || 60, avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
for (const bot of (process.argv[3] ? [process.argv[3]] : Object.keys(Park.BOTS))) for (const aspect of [1.78, 0.52]) {
  const rows = CONFIG.secrets.map((_, level) => {
    const g = Array.from({ length: N }, (_, i) => Park.autoplay('b' + i, bot, aspect, level, 90)), w = g.filter((x) => x.over?.won), y = (r) => g.filter((x) => x.over?.why === r).length;
    return `${Math.round(100 * w.length / N)}% in ${avg(w.map((x) => x.t)).toFixed(0)}s (seen ${y('seen')}, trail ${y('trail')}, told by you ${Math.round(100 * avg(g.map((x) => x.log.byYou / Math.max(1, x.log.all))))}%)`;
  });
  console.log(bot.padEnd(9), aspect > 1 ? 'wide' : 'tall', rows.join(' | '));
}
