import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Oyun} from '../js/oyun.js';
import {I} from '../js/motor.js';
import {projeler,baslat,ilerle,karar} from '../js/projeler.js';
const g=await Oyun.yukle(readFileSync(new URL('../ulke.wasm',import.meta.url)),Math.random);
g.x.add_money(10000);
g.S[I.NUFUZ]=0;
function bitir(){g.S[I.DAY]=Math.ceil(g.m.santiye.son);ilerle(g);}
baslat(g,0);const kalan=g.para;
baslat(g,1);assert.equal(g.para,kalan);
bitir();karar(g,1);assert.equal(g.m.santiye.asama,1);
karar(g,2);assert.equal(g.para,kalan);
g.S[I.NUFUZ]=40;
for(const [i,q] of projeler.entries()){
  baslat(g,i);bitir();g.m=JSON.parse(JSON.stringify(g.m));
  karar(g,i%2);assert.equal(g.m.santiye.son-g.gun,Math.ceil(q.gun*(i%2?1:2)/3));
  bitir();ilerle(g);baslat(g,i);assert.ok(!g.m.santiye);
}
assert.deepEqual(g.m.eserler,[0,1,2,3]);
assert.equal(g.S[I.NUFUZ],24);
