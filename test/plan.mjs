import assert from 'node:assert/strict';
import {Oyun} from '../js/oyun.js';
import {I,o} from '../js/motor.js';
import {readFileSync} from 'node:fs';
const g=await Oyun.yukle(readFileSync(new URL('../ulke.wasm',import.meta.url)),Math.random);
g.O[o.GDP]=100;
g.planBaslat(true);
g.planBaslat(false);
assert.ok(g.m.plan.zor);
const nf=g.S[I.NUFUZ];
function day(happy){
  g.S[I.DAY]++;
  g.S[I.HAPPY]=happy;
  g.O[o.GDP]=120;
  g.planKontrol();
}
day(70);
day(60);
assert.equal(g.m.plan.seri,0);
for(let i=0;i<8;i++) day(70);
assert.equal(g.S[I.NUFUZ],nf+15);
g.planBaslat(false);
g.S[I.DAY]+=89;
day(10);
assert.ok(!g.m.plan);
assert.equal(g.m.planZafer,1);
