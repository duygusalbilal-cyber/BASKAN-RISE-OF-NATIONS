// Yapay oyuncu: kuralları sınar ve ilerleme hızını ölçer. Kullanım: node test/denge.mjs [dakika]
import { readFileSync } from 'fs'; import { Oyun } from '../js/oyun.js'; import * as V from '../js/veri.js'; import { I, o, C, OC, NL } from '../js/motor.js'; import { olaylar } from '../js/olay.js';
let s = 12345; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, DK = +(process.argv[2] || 120), yaz = process.argv[3] !== 'sus';
const g = await Oyun.yukle(readFileSync(new URL('../ulke.wasm', import.meta.url)), rnd); g.m.ulkem = { ad: 'Deneme', ilke: 'sanayi', cog: 'kiyi', sehir: V.SEHIR.map(q => q.ad) }; g.hesapla();
let olayN = 0; const kot = {}; g.on('olay', q => { olayN++; const e = q.o[Math.floor(rnd() * q.o.length)]; const r = e[1](); if (typeof r !== 'string' || !r) throw Error('Olay sonucu boş: ' + q.id); }); const K = V.K;
const log = []; g.on('iflas', k => log.push('   KURTARMA ' + V.para(k))); g.on('secim', r => log.push(`   seçim: ${r.ok ? 'kazanıldı' : 'KAYBEDİLDİ'} %${r.oy.toFixed(1)}`));
const bos = c => { for (let q = 0; q < 81; q++) { const i = c * 83 + q; if (g.lot(i, 0)) continue; const z = Math.floor(q / 27) * 3 + Math.floor((q % 9) / 3); if (g.S[I.ZONE + c] >> z & 1) return i; } return -1; };
function oyna() {
  while (g.gorev() && g.gorev().now(g) >= g.gorev().goal) g.gorevAl();
  for (let c = 0; c < 4; c++) g.hepsiniTopla(c); if (g.S[I.EN] > 20) for (let i = 0; i < 2; i++) g.mesai();
  for (const t of V.TEK) if (g.tekAcik(t) && !g.m.tek.includes(t.id)) g.arge(t.id);
  for (let k = 0; k < 8; k++) if (!g.m.bakan[k] && g.S[I.NUFUZ] > 12) g.bakanAta(k, 1);
  for (let i = 0; i < 6; i++) { const q = g.m.sirket[i]; if (!q) { if (g.para > V.SEKTOR[i].bedel * 1.6) g.sirketKur(i, '', 0, 0); } else if (!q.ceo) { if (g.para > g.ceoAday(i)[0].bedel * 1.5) g.ceoAl(i, 0); } else if (!q.halk && q.lv > 1 && i === 0) g.hisse(0, 10); else if (q.lv < 10 && g.para > g.sirketBedel(i) * 3) g.sirketYukselt(i); }
  if (g.S[I.NUFUZ] > 25 && g.sayi(34)) for (const id of ['saglik', 'burs', 'yerli', 'toplu', 'asgari', 'dijital']) if (!g.yasada(id) && g.yasaDestek(id) > 54) { g.yasaOyla(id, 0); break; }
  if (g.S[I.NUFUZ] > 30) g.m.ulke.forEach((u, i) => { if (!u.el) g.diplo(i, 'elcilik'); else if (!u.ti) g.diplo(i, 'ticaret'); else if (u.rel > 75 && !u.it) g.diplo(i, 'ittifak'); }); g.m.ulke.forEach((u, i) => { if (g.para > g.hediyeBedel(i) * 12 && u.rel < 80 && g.gun - u.son > 40) g.diplo(i, 'hediye'); if (u.ti && !u.pr && g.para > g.projeBedel() * 2) g.diplo(i, 'proje'); });
  for (let c = 1; c < 4; c++) if (g.S[I.OPEN + c] < 1 && g.para > g.x.city_cost(c) * 1.3) g.sehirAc(c); if (!g.m.yaris) g.yarisBasla(2);
  for (let c = 0; c < 4; c++) {
    if (g.S[I.OPEN + c] < 1) continue; const q = f => g.sehir(c, f), P = g.S[I.POP + c], ist = []; const uret = c === 0 ? 1 : .6;
    if (c === 0 && !g.sayi(33) && !g.x.kind_count(33)) ist.push(33);
    if (q(C.CAP) < 12 || (c > 0 && q(C.CAP) < 20)) ist.push(g.seviye >= 3 && c > 0 ? 2 : 1); else if (c === 0 && !g.x.kind_count(9)) ist.push(9); else if (c === 0 && !g.x.kind_count(4)) ist.push(4);
    if (q(C.PC) + 2 > q(C.PP) * .95) ist.push(g.seviye >= 14 && g.aktif(16) && g.para > 500 ? 16 : g.seviye >= 5 ? 14 : 13);
    if (q(C.WC) + 1 > q(C.WP) * .95) ist.push(17); if (q(C.HEALTH) < P) ist.push(28); if (q(C.EDU) < P) ist.push(g.seviye >= 7 && P > 100 ? 27 : 26); if (q(C.SAFE) < P * .9) ist.push(29); if (q(C.FUN) < P * .9) ist.push(g.seviye >= 8 && P > 150 ? 32 : 31);
    if (g.O[o.GP] < g.O[o.GC] * 1.05) ist.push(g.aktif(10) && g.seviye >= 8 ? 10 : 9); const jr = q(C.JOBS) / Math.max(1, q(C.WORK));
    if (jr < 1.02) { const T = [4, 5, 6, 7, 8, 12, 11, 21, 22, 23, 24, 25, 18, 20].filter(k => g.def[k].lv <= g.seviye && g.aktif(k) && g.x.kind_count(k) < 7); T.sort((a, b) => g.x.kind_count(a) * 3 - g.x.kind_count(b) * 3 + rnd() - .5); ist.push(T[0]); }
    if (jr > .95) ist.push(g.aktif(3) && g.seviye >= 9 ? 3 : g.seviye >= 3 ? 2 : 1); if (c === 0 && g.seviye >= 3 && !g.x.kind_count(40)) ist.unshift(40); if (g.seviye >= 5 && !g.x.kind_count(34)) ist.push(34); if (g.seviye >= 7 && g.x.kind_count(35) < 2) ist.push(35); if (g.seviye >= 12 && g.aktif(36) && !g.x.kind_count(36)) ist.push(36); if (g.seviye >= 18 && g.aktif(37) && !g.x.kind_count(37)) ist.push(37);
    let oldu = false; for (const k of ist) { if (!k) continue; const i = bos(c); if (i < 0) break; if (g.x.build_cost(k) < g.para) { const r = g.kur(i, k); if (!r) { oldu = true; break; } } else break; }
    if (g.seviye >= 6) { g.kur(c * 83 + 81, 38); g.kur(c * 83 + 82, 39); }
    if (!oldu) { // yükselt ya da bölge aç
      if (bos(c) < 0 && g.para > g.x.zone_cost(c) * 1.1) { for (let z = 0; z < 9; z++) if (!(g.S[I.ZONE + c] >> z & 1) && g.bolgeKomsu(c, z)) { g.bolgeAc(c, z); break; } }
      if (bos(c) < 0) { let e = -1, b = 1e18; const dar = ist[0]; for (let q2 = 0; q2 < 83; q2++) { const i = c * 83 + q2, u = g.x.upgrade_cost(i); if (u > 0 && g.lot(i, 2) <= 0) { const w = u * (g.lot(i, 0) === dar ? .2 : 1); if (w < b) { b = w; e = i; } } } if (e >= 0 && g.x.upgrade_cost(e) < g.para * .7) g.yukselt(e); }
    }
  }
}
const izle = process.env.IZ ? process.env.IZ.split(",").map(Number) : [1, 2, 3, 5, 8, 12, 16, 20, 30, 45, 60, 80, 100, 120, 150, 180, 240];
for (let t = 0; t < DK * 60; t += .25) {
  g.ilerle(.25); if (t % (+process.env.HIZ || 2) === 0) oyna(); if (g.para < -1e6 || !Number.isFinite(g.para)) throw Error('Para bozuldu'); const d = (t + .25) / 60;
  if (izle.includes(d) && yaz) { console.log(log.splice(0).join('\n')); console.log(`${String(d).padStart(3)}dk sv${g.seviye} para ${V.para(g.para)} net ${V.para(g.O[o.NET])}/g nüfus ${V.kisi(g.O[o.POP])} mutlu ${g.S[I.HAPPY].toFixed(0)} anket ${g.anket().toFixed(0)} enf ${g.S[I.INFL].toFixed(1)} bina ${g.toplamBina()} görev ${g.m.gorev} tek ${g.m.tek.length} nüfuz ${g.S[I.NUFUZ].toFixed(0)} sıra ${g.sira()} güç ${g.guc().toFixed(0)} şehir ${g.sehirSayisi()} H[${[...Array(12)].map((_, j) => g.O[o.H + j].toFixed(0))}]`); }
}
if (g.O[o.POP] < 50) throw Error('Ülke gelişmedi'); if (!g.m.secim.kazan) throw Error('Hiç seçim kazanılamadı');
const d = g.paket(); g.geriYukle(JSON.parse(JSON.stringify(d))); if (!g.gecerli(d)) throw Error('Kayıt geçersiz'); globalThis.btoa ??= x => Buffer.from(x, 'binary').toString('base64'); const cz = g.kodCoz(g.kod()); if (cz.m.ulkem.ad !== 'Deneme') throw Error('Yedek kodu bozuk');
for (const q of olaylar(g)) for (const e of q.o) { const r = e[1](); if (typeof r !== 'string') throw Error(q.id); }
console.log(`Tamam: ${DK} dakika, ${olayN} karar, ${g.m.secim.kazan} seçim zaferi, ${g.m.gorev}/${V.GOREV.length} görev, gelir kalemleri ${['TINC', 'TCORP', 'TVAT', 'BIZ', 'TOUR', 'EXP', 'IMP', 'UPK', 'MIN', 'LAW', 'INT'].map(k => k + '=' + g.O[o[k]].toFixed(2)).join(' ')}`);
