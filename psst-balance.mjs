// Usage: node psst-balance.mjs [rounds]. Plays the game inside psst.html with automated players.
import fs from 'node:fs'; import vm from 'node:vm';
const src = process.env.SIM ? fs.readFileSync(process.env.SIM, 'utf8') : fs.readFileSync(new URL('./psst.html', import.meta.url), 'utf8').match(/<script id="sim">([\s\S]*?)<\/script>/)[1];
const { Psst } = vm.runInNewContext(src + ';({Psst})'), N = +process.argv[2] || 1000;
for (const bot of Object.keys(Psst.BOTS)) {
  const g = Array.from({ length: N }, (_, i) => Psst.autoplay(i + 1, bot)), q = (f, p) => g.map(f).sort((a, b) => a - b)[Math.floor(N * p)];
  console.log(bot.padEnd(12), `round length: typical ${q((x) => x.t, .5).toFixed(0)}s, most ${q((x) => x.t, .1).toFixed(0)}-${q((x) => x.t, .9).toFixed(0)}s`, `| score: typical ${q((x) => x.score, .5).toFixed(0)}, top tenth ${q((x) => x.score, .9).toFixed(0)}+`);
}
