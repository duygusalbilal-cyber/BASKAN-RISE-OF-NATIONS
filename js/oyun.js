// Ülke yönetimi sistemleri: şirketler, kabine, meclis, Ar-Ge, diplomasi, seçim, görevler. DOM kullanmaz.
import { I, LF, SLOT, NL, o, OC, C, motorYukle } from './motor.js';
import * as V from './veri.js';
import { olaySec } from './olay.js';

const KEY = 'baskan-v1', clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const YIL = 360, DONEM = 4 * YIL, GUNSN = 1.5;
const yeniMeta = () => ({
  v: 2, ulkem: null, sirket: Array(6).fill(null), bakan: Array(8).fill(null), aday: {}, yasa: [], sandalye: 54, tek: [], arge: null,
  ulke: V.ULKE.map(u => ({ rel: u.rel, el: 0, ti: 0, it: 0, pr: 0, prGun: 0, guc: u.guc, son: -99 })), gorev: 0, basarim: [], secim: { gun: DONEM + 90, bonus: 0, kazan: 0, kayip: 0, kamp: {} }, gecici: [], tarih: [], haber: [], odul: { gun: '', seri: 0 },
  yaris: null, yarisKazan: 0, itibar: 0, borcKapat: 0, borsaKar: 0, karar: 0, kosul: {}, ayar: { ses: true, muzik: true, gfx: 'oto', gok: 'oto', hiz: 1, otoYukselt: false, otoYukseltRezerv: 25 }, miras: 0, t: 0, tur: {}, felaket: null, ipucu: {},
});

export class Oyun {
  constructor(motor, rnd = Math.random) { Object.assign(this, motor); this.I = I; this.o = o; this.rnd = rnd; this.m = yeniMeta(); this.dinle = {}; this.ayGun = 0; this.haftaGun = 0; this.olayT = 70; this.fiyatHiz = [0, 0, 0, 0]; this.uzak = 0; this.hesapla(); this.x.tick(0); }
  static async yukle(bytes, rnd) { return new Oyun(await motorYukle(bytes), rnd); }
  on(k, f) { (this.dinle[k] ??= []).push(f); return this; }
  yay(k, ...a) { for (const f of this.dinle[k] || []) f(...a); }
  // ---------- kısayollar ----------
  get para() { return this.S[I.MONEY]; } get gun() { return this.S[I.DAY]; } get seviye() { return this.x.level(); }
  lot(i, f) { return this.S[I.LOT + i * 5 + f]; }
  sehir(c, f) { return this.O[o.CITY + c * OC + f]; }
  sayi(k) { let n = 0; for (let i = 0; i < NL; i++) if (this.lot(i, 0) === k && this.lot(i, 1) > 0) n++; return n; }
  toplamBina() { let n = 0; for (let i = 0; i < NL; i++) if (this.lot(i, 1) > 0) n++; return n; }
  enYuksek() { let n = 0; for (let i = 0; i < NL; i++) n = Math.max(n, this.lot(i, 1)); return n; }
  bolgeSayisi(c) { let n = 0, z = this.S[I.ZONE + c]; while (z) { n += z & 1; z >>= 1; } return n; }
  sehirSayisi() { return [0, 1, 2, 3].filter(c => this.S[I.OPEN + c] > .5).length; }
  tarih(g = this.gun) { const d = Math.floor(g); return { yil: 1 + Math.floor(d / 360), ay: Math.floor(d / 30) % 12, gun: d % 30 + 1 }; }
  mevsim() { return Math.floor(((Math.floor(this.gun / 30) + 10) % 12) / 3); } // 0 ilkbahar 1 yaz 2 sonbahar 3 kış
  aktif(k) { return !V.BINA[k].tek || this.m.tek.includes(V.BINA[k].tek); }
  haber(t, tip = 'bilgi') { this.m.haber.unshift({ t, g: Math.floor(this.gun), tip }); this.m.haber.length = Math.min(40, this.m.haber.length); this.yay('haber', t, tip); }
  // ---------- çarpanlar ----------
  hesapla() {
    const { x, S, etki, m } = this; x.mods_reset();
    if (m.ulkem) etki(V.ILKE.find(i => i.id === m.ulkem.ilke)?.fx);
    for (const t of m.tek) etki(V.TEK.find(q => q.id === t)?.fx);
    for (const y of m.yasa) etki(V.YASA.find(q => q.id === y)?.fx);
    for (const g of m.gecici) etki(g.fx);
    m.ulke.forEach((u, i) => { const d = V.ULKE[i]; if (u.ti) { etki(d.fx); etki('EXP*1.05'); } if (u.pr === 2) etki(d.pfx); if (u.it) etki('DEF*1.12 NUF*1.06'); if (u.el) etki('NUF*1.05'); });
    m.sirket.forEach((s, i) => { S[I.AUTO + i] = s?.ceo ? 1 : 0; if (!s) return; let q = 1.1 + .07 * (s.lv - 1); if (s.ceo) { const h = V.CEO_HUY[s.ceo.huy]; q *= h.g; if (h.h) etki('HAPPY+' + h.h); if (h.s) etki('SCI*' + h.s); } etki(`SEC${i}*${(q * (1 - s.halk * .005)).toFixed(4)}`); });
    // kabine: bütçe × bakan becerisi. 1.0 = yetkin bakan, normal bütçe
    const e = k => { const b = m.bakan[k], f = S[I.BUD + k]; return f * (b ? .7 + .1 * b.bec : .72); };
    const p = (k, n, g = 1) => { const v = 1 + (e(k) - 1) * g; etki(`${n}*${Math.max(.2, v).toFixed(4)}`); };
    p(0, 'TAX', .45); p(1, 'HEALTH'); p(2, 'EDU'); p(2, 'SCI', .4); p(3, 'SAFE'); p(4, 'DEF'); p(5, 'ENV', .6); p(5, 'POWER', .3); p(6, 'SPEED'); etki(`COST*${(1 - (e(6) - 1) * .22).toFixed(4)}`); p(7, 'NUF'); p(7, 'EXP', .3);
    for (const b of m.bakan) if (b?.huy === 1) etki('HAPPY+1');
    etki(`ALL*${(1 + .05 * m.miras + .03 * m.itibar).toFixed(3)}`); if (m.zayif > 0) etki('TAX*.85 NUF*.7');
    x.tick(0);
  }
  gecici(ad, fx, gun) { this.m.gecici.push({ ad, fx, son: this.gun + gun, bas: this.gun }); this.hesapla(); }
  // ---------- inşaat ----------
  kur(i, k) {
    if (!this.aktif(k)) return 'Bu bina için Ar-Ge gerekiyor'; const r = this.x.build(i, k);
    if (r) return [, 'Bu arsa uygun değil', 'Kasada yeterli para yok', `Devlet seviyesi ${this.def[k].lv} gerekiyor`, 'Bu bina bu arsaya kurulamaz', 'Ülkede yalnızca bir tane olabilir'][r];
    this.yay('insa', i, k); return '';
  }
  yukselt(i) { const r = this.x.upgrade(i); if (r) return r === 2 ? 'Kasada yeterli para yok' : 'Şu an yükseltilemez'; this.yay('insa', i, this.lot(i, 0)); return ''; }
  // Her oyun günü, gerçek motor bedelleriyle yalnızca uygun binaları yükselt.
  otomatikYukselt() {
    const a = this.m.ayar;
    if (!this.m.ulkem || a.otoYukselt !== true || !(this.para > 0)) return 0;
    const oran = [0, 25, 50].includes(a.otoYukseltRezerv) ? a.otoYukseltRezerv : 25;
    const rezerv = this.para * oran / 100, aday = [];
    for (let i = 0; i < NL; i++) {
      if (this.S[I.OPEN + Math.floor(i / SLOT)] < .5 || !this.lot(i, 0)) continue;
      const l = this.lot(i, 1);
      if (l < 1 || l >= 5 || this.lot(i, 2) > 0) continue;
      const c = this.x.upgrade_cost(i);
      if (c > 0 && Number.isFinite(c)) aday.push({ i, l, c });
    }
    aday.sort((a, b) => a.l - b.l || a.c - b.c || a.i - b.i);
    let n = 0;
    for (const { i } of aday) {
      const c = this.x.upgrade_cost(i);
      if (c > 0 && c <= this.para - rezerv && !this.yukselt(i)) n++;
    }
    return n;
  }
  yik(i) { if (!this.x.demolish(i)) return 'Köşk yıkılamaz'; this.yay('yik', i); return ''; }
  onar(i) { if (!this.x.repair(i)) return 'Kasada yeterli para yok'; this.yay('onar', i); return ''; }
  topla(i) { const v = this.x.collect(i); if (v > 0) this.yay('topla', i, v); return v; }
  hepsiniTopla(c) { let t = 0; for (let q = 0; q < SLOT; q++) t += this.topla(c * SLOT + q); return t; }
  bolgeAc(c, z) { const r = this.x.open_zone(c, z); if (r) return r === 2 ? 'Kasada yeterli para yok' : 'Bu bölge açılamaz'; this.haber(`${this.sehirAd(c)} ${V.BOLGE_AD[z]} bölgesi imara açıldı`, 'iyi'); this.yay('bolge', c, z); return ''; }
  bolgeKomsu(c, z) { const m = this.S[I.ZONE + c], r = Math.floor(z / 3), k = z % 3; return [[r - 1, k], [r + 1, k], [r, k - 1], [r, k + 1]].some(([a, b]) => a >= 0 && a < 3 && b >= 0 && b < 3 && m >> (a * 3 + b) & 1); }
  sehirAd(c) { return this.m.ulkem?.sehir?.[c] || V.SEHIR[c].ad; }
  sehirAc(c) { const r = this.x.open_city(c); if (r) return r === 2 ? 'Kasada yeterli para yok' : `Devlet seviyesi ${this.x.city_level(c)} gerekiyor`; this.haber(`${this.sehirAd(c)} kuruldu`, 'iyi'); this.yay('sehir', c); return ''; }
  mesai() { const v = this.x.work(); if (v && this.S[I.WORKS] % 8 === 0) { this.S[I.NUFUZ]++; this.yay('nufuz', 1); } return v; }
  // ---------- şirketler ----------
  sektorGelir(i) { return this.O[o.SECI + i]; }
  sirketDeger(i) { const s = this.m.sirket[i]; return s ? Math.max(10, (this.sektorGelir(i) * 160 + 12 * s.lv) * s.fiyat * (V.CEO_HUY[s.ceo?.huy]?.b || 1)) : 0; }
  sirketKur(i, ad, renk, logo) {
    if (this.m.sirket[i]) return 'Bu sektörde şirketin var'; if (!this.O[o.SECN + i]) return `Önce bu sektörden bir bina kur (${V.SEKTOR[i].d})`; if (!this.x.spend(V.SEKTOR[i].bedel)) return 'Kasada yeterli para yok';
    this.m.sirket[i] = { ad: ad || V.SEKTOR[i].oner, renk, logo, lv: 1, ceo: null, halk: 0, fiyat: 1, hiz: 0, gec: [1], odenen: 0 }; this.x.add_xp(8); this.haber(`${this.m.sirket[i].ad} kuruldu`, 'iyi'); this.hesapla(); return '';
  }
  sirketBedel(i) { const s = this.m.sirket[i]; return V.SEKTOR[i].bedel * 1.8 * 2.7 ** (s.lv - 1) * (V.CEO_HUY[s.ceo?.huy]?.u || 1); }
  sirketYukselt(i) { const s = this.m.sirket[i]; if (s.lv >= 10) return 'En üst seviyede'; if (!this.x.spend(this.sirketBedel(i))) return 'Kasada yeterli para yok'; s.lv++; this.x.add_xp(6 + s.lv * 4); if (s.lv % 2) this.haber(`${s.ad} artık ${V.KADEME[(s.lv - 1) >> 1].toLocaleLowerCase('tr')} bir marka`, 'iyi'); this.hesapla(); return ''; }
  ceoAday(i) { const k = 'c' + i; if (!this.m.aday[k] || this.m.aday[k].g < this.gun - 240) { const n = V.CEO_AD.filter(a => !this.m.sirket.some(s => s?.ceo?.ad === a)); this.m.aday[k] = { g: this.gun, l: [0, 1, 2].map(() => ({ ad: n.splice(Math.floor(this.rnd() * n.length), 1)[0], huy: Math.floor(this.rnd() * 5), bedel: V.SEKTOR[i].bedel * (.35 + this.rnd() * .4) })) }; } return this.m.aday[k].l; }
  ceoAl(i, n) { const a = this.ceoAday(i)[n]; if (!this.x.spend(a.bedel)) return 'Kasada yeterli para yok'; this.m.sirket[i].ceo = { ad: a.ad, huy: a.huy }; delete this.m.aday['c' + i]; this.hesapla(); for (let l = 0; l < NL; l++) if (this.lot(l, 0) && this.def[this.lot(l, 0)].sec === i) this.x.collect(l); this.haber(`${a.ad}, ${this.m.sirket[i].ad} CEO'su oldu`, 'iyi'); return ''; }
  hisse(i, d) { // d = +10: %10 daha halka arz, −10: geri al
    const s = this.m.sirket[i]; if (s.lv < 2) return 'Halka arz için şirket 2. seviyede olmalı'; const y = s.halk + d; if (y < 0 || y > 49) return 'Hisselerin en çok %40\'ı halka açılabilir';
    const t = this.sirketDeger(i) * Math.abs(d) / 100; if (d > 0) { this.x.add_money(t); s.odenen += t; } else { if (!this.x.spend(t)) return 'Kasada yeterli para yok'; const o0 = s.odenen * -d / s.halk; if (t < o0) this.m.borsaKar += o0 - t; s.odenen -= o0; }
    s.halk = y; this.hesapla(); return '';
  }
  // ---------- kabine ----------
  bakanAday(k) { const q = 'b' + k; if (!this.m.aday[q] || this.m.aday[q].g < this.gun - 360) { const n = V.BAKAN_AD.filter(a => !this.m.bakan.some(b => b?.ad === a)); this.m.aday[q] = { g: this.gun, l: [0, 1, 2].map(j => { const bec = clamp(Math.floor(1.6 + this.rnd() * 2 + j * .8), 1, 5); return { ad: n.splice(Math.floor(this.rnd() * n.length), 1)[0], bec, huy: Math.floor(this.rnd() * 4), bedel: 2 + bec * 2 }; }) }; } return this.m.aday[q].l; }
  bakanAta(k, n) { const a = this.bakanAday(k)[n]; if (this.S[I.NUFUZ] < a.bedel) return `${a.bedel} nüfuz gerekiyor`; this.S[I.NUFUZ] -= a.bedel; this.m.bakan[k] = { ad: a.ad, bec: a.bec, huy: a.huy, tec: 0, g: this.gun }; delete this.m.aday['b' + k]; this.x.add_xp(5); this.haber(`${a.ad}, ${V.BAKANLIK[k].ad} Bakanı oldu`); this.hesapla(); return ''; }
  bakanAl(k) { const b = this.m.bakan[k]; if (!b) return; this.m.bakan[k] = null; this.haber(`${b.ad} görevden alındı`); this.hesapla(); }
  butce(k, v) { this.S[I.BUD + k] = clamp(v, .5, 1.5); this.hesapla(); }
  // ---------- meclis ----------
  yasaDestek(id, lobi = 0) { // 100 sandalyeden kaçı evet der
    const y = V.YASA.find(q => q.id === id), W = [30, 16, 14, 22, 18], kal = this.yasada(id) ? -1 : 1, halk = y.s.reduce((a, s, j) => a + s * W[j], 0) / 100 * kal;
    const ben = this.m.sandalye * clamp(.8 + halk * .14, .5, 1); let muh = 0; y.s.forEach((s, j) => { muh += (100 - this.m.sandalye) * W[j] / 100 * clamp(.18 + s * kal * .24 + (this.S[I.GR + j] - 50) * .004, 0, .95); });
    return Math.round(clamp(ben + muh + lobi * 5, 0, 100));
  }
  yasada(id) { return this.m.yasa.includes(id); }
  yasaOyla(id, lobi) { const y = V.YASA.find(q => q.id === id), kal = this.yasada(id), b = (kal ? Math.ceil(y.b / 2) : y.b) + lobi * 4; if (!this.sayi(34)) return { h: 'Önce Meclis binasını kur' }; if (this.S[I.NUFUZ] < b) return { h: `${b} nüfuz gerekiyor` }; this.S[I.NUFUZ] -= b; const evet = clamp(this.yasaDestek(id, lobi) + Math.round((this.rnd() - .5) * 6), 0, 100), ok = evet > 50; if (ok) { if (kal) this.m.yasa = this.m.yasa.filter(q => q !== id); else this.m.yasa.push(id); this.x.add_xp(8); this.hesapla(); } this.haber(`${y.ad} ${kal ? 'kaldırılması' : ''} ${evet} oyla ${ok ? 'kabul edildi' : 'reddedildi'}`.replace('  ', ' '), ok ? 'iyi' : 'kotu'); return { ok, evet }; }
  // ---------- Ar-Ge ----------
  tekAcik(t) { return !t.r || this.m.tek.includes(t.r); }
  arge(id) { const t = V.TEK.find(q => q.id === id); if (this.m.tek.includes(id)) return 'Zaten geliştirildi'; if (!this.tekAcik(t)) return 'Önce önceki teknoloji gerekli'; if (this.S[I.SCI] < t.b) return `${V.num(t.b - this.S[I.SCI])} Ar-Ge puanı daha gerekli`; this.S[I.SCI] -= t.b; this.m.tek.push(id); this.x.add_xp(10 + Math.sqrt(t.b) * 1.5); this.haber(`Yeni teknoloji: ${t.ad}`, 'iyi'); this.hesapla(); this.yay('tek', t); return ''; }
  // ---------- diplomasi ----------
  guc() { return this.O[o.GDP] / 420 + this.O[o.POP] * .22 + this.O[o.DEF] * 1.1 + this.m.tek.length * 9 + this.m.itibar * 20 + this.S[I.HAPPY] * .5; }
  siralama() { return [...this.m.ulke.map((u, i) => ({ i, ad: V.ULKE[i].ad, guc: u.guc })), { i: -1, ad: this.m.ulkem?.ad || 'Ülken', guc: this.guc() }].sort((a, b) => b.guc - a.guc); }
  sira() { return this.siralama().findIndex(q => q.i < 0) + 1; }
  hediyeBedel(i) { return Math.max(6, this.O[o.GDP] * .0022) * (V.ULKE[i].sert ? 1.4 : 1); }
  iliski(i, d) { const u = this.m.ulke[i]; u.rel = clamp(u.rel + d, -100, 100); }
  diplo(i, is) {
    const u = this.m.ulke[i], d = V.ULKE[i], S = this.S, nf = n => S[I.NUFUZ] < n ? `${n} nüfuz gerekiyor` : (S[I.NUFUZ] -= n, ''); let h;
    if (is === 'hediye') { if (this.gun - u.son < 30) return 'Aynı ülkeye ayda bir destek gönderilebilir'; if (!this.x.spend(this.hediyeBedel(i))) return 'Kasada yeterli para yok'; u.son = this.gun; this.iliski(i, d.sert ? 7 : 10); this.haber(`${d.ad} ülkesine destek gönderildi`); }
    else if (is === 'elcilik') { if (u.rel < 0) return 'İlişkiler sıfırın üstünde olmalı'; if ((h = nf(10))) return h; u.el = 1; this.iliski(i, 10); this.haber(`${d.ad} elçiliği açıldı`, 'iyi'); }
    else if (is === 'ticaret') { if (!u.el) return 'Önce elçilik aç'; if (u.rel < 25) return 'İlişki 25 olmalı'; if ((h = nf(12))) return h; u.ti = 1; this.iliski(i, 6); this.haber(`${d.ad} ile ticaret anlaşması imzalandı`, 'iyi'); this.yay('anlasma', i); }
    else if (is === 'proje') { if (!u.ti) return 'Önce ticaret anlaşması gerekli'; if (u.rel < 50) return 'İlişki 50 olmalı'; if (!this.x.spend(this.projeBedel())) return 'Kasada yeterli para yok'; u.pr = 1; u.prGun = this.gun + 120; this.haber(`${d.proje} başladı`, 'iyi'); }
    else if (is === 'ittifak') { if (u.rel < 75) return 'İlişki 75 olmalı'; if ((h = nf(25))) return h; u.it = 1; this.haber(`${d.ad} ile ittifak kuruldu`, 'iyi'); this.yay('anlasma', i); }
    else if (is === 'istihbarat') { if ((h = nf(8))) return h; if (this.rnd() < .58) { const s = Math.max(6, this.O[o.SCI] * 45); S[I.SCI] += s; this.haber(`İstihbarat başarılı: +${V.num(s)} Ar-Ge puanı`, 'iyi'); } else { this.iliski(i, -24); this.haber(`Ajanımız ${d.ad} ülkesinde yakalandı`, 'kotu'); } }
    this.x.add_xp(6); this.hesapla(); return '';
  }
  projeBedel() { return Math.max(120, this.O[o.GDP] * .012); }
  yarisBasla(i) { if (this.m.yaris) return 'Süren bir yarış var'; if (this.O[o.POP] < 60) return 'Yarış için 60 bin nüfus gerekli'; const g = this.O[o.GDP]; this.m.yaris = { i, bas: this.gun, son: this.gun + 540, g0: g, hedef: g * (1.32 + this.m.yarisKazan * .03) }; this.haber(`${V.ULKE[i].ad} ile kalkınma yarışı başladı`); return ''; }
  // ---------- seçim ----------
  anket() { return clamp(this.O[o.POLL] + this.m.secim.bonus, 3, 97); }
  secimKalan() { return this.m.secim.gun - this.gun; }
  KAMP = [{ id: 'miting', ad: 'Büyük miting', ik: 'megaphone', nf: 8, d: 'Anket +2,5' }, { id: 'reklam', ad: 'Tanıtım kampanyası', ik: 'tv', pr: .0018, d: 'Anket +2' }, { id: 'vaat', ad: 'Halka vaat', ik: 'scroll-text', nf: 4, d: 'Anket +3, seçimden sonra bütçeye yük' }];
  kampanya(id) { const s = this.m.secim, q = this.KAMP.find(k => k.id === id); if (this.secimKalan() > 120) return 'Kampanya dönemi seçime 120 gün kala başlar'; if ((s.kamp[id] || 0) >= 2) return 'Bu dönem yeterince yapıldı'; if (q.nf) { if (this.S[I.NUFUZ] < q.nf) return `${q.nf} nüfuz gerekiyor`; this.S[I.NUFUZ] -= q.nf; } else if (!this.x.spend(Math.max(15, this.O[o.GDP] * q.pr))) return 'Kasada yeterli para yok'; s.kamp[id] = (s.kamp[id] || 0) + 1; s.bonus += { miting: 2.5, reklam: 2, vaat: 3 }[id]; if (id === 'vaat') s.vaat = (s.vaat || 0) + 1; this.yay('kampanya', id); return ''; }
  secimYap() {
    const s = this.m.secim, oy = clamp(this.anket() + (this.rnd() - .5) * 3.2, 5, 95), ok = oy > 50; if (s.vaat) this.gecici('Seçim vaatleri', `LAWCOST+${(s.vaat * .5).toFixed(1)}`, 180);
    this.m.sandalye = Math.round(clamp(oy * 1.04, 20, 78)); s.gun += DONEM; s.bonus = 0; s.kamp = {}; s.vaat = 0; this.S[I.TERM]++;
    if (ok) { s.kazan++; this.S[I.NUFUZ] += 20; this.x.add_money(Math.max(30, this.O[o.NET] * 25)); this.x.add_xp(30); this.gecici('Balayı dönemi', 'HAPPY+4', 180); } else { s.kayip++; this.m.zayif = 360; this.gecici('Koalisyon pazarlığı', 'HAPPY+7', 360); this.S[I.NUFUZ] *= .5; }
    this.haber(ok ? `Seçim zaferi: %${V.num(oy, 1)}` : `Seçim kaybedildi: %${V.num(oy, 1)}. Koalisyon hükümeti kuruldu`, ok ? 'iyi' : 'kotu'); this.hesapla(); this.yay('secim', { ok, oy }); return { ok, oy };
  }
  // ---------- görev, ödül, başarım, miras ----------
  gorev() { return V.GOREV[this.m.gorev]; }
  gorevOdul(q) { return Math.max(q.r, this.O[o.NET] * 14); }
  gorevAl() { const q = this.gorev(); if (!q || q.now(this) < q.goal) return 0; const r = this.gorevOdul(q); this.x.add_money(r); this.S[I.NUFUZ] += q.nf; this.x.add_xp(3 + this.m.gorev * .8); this.m.gorev++; this.yay('gorev', q, r); return r; }
  gunluk(d = 0) { return new Date(Date.now() - d * 864e5).toLocaleDateString('en-CA'); }
  odulAl() { const w = this.m.odul, b = this.gunluk(); if (w.gun === b) return 0; w.seri = w.gun === this.gunluk(1) ? w.seri % 7 + 1 : 1; w.gun = b; const r = Math.max(8, this.O[o.NET] * 40) * w.seri; this.x.add_money(r); this.S[I.NUFUZ] += 1 + w.seri; return r; }
  mirasPuan() { return this.m.secim.kazan < 2 || this.O[o.POP] < 800 ? 0 : Math.floor(Math.sqrt(this.O[o.GDP] / 4000)) + this.m.secim.kazan; }
  mirasBirak() { const p = this.mirasPuan(); if (!p) return 0; const m = this.m, y = yeniMeta(); y.miras = m.miras + p; y.ayar = m.ayar; y.odul = m.odul; y.basarim = m.basarim; y.cag = (m.cag || 1) + 1; this.x.reset_all(); this.m = y; this.x.add_money(20 * y.miras); this.hesapla(); this.kaydet(); return p; }
  // ---------- zaman ----------
  ilerle(sn) {
    const m = this.m; if (!m.ulkem) return; const hiz = m.ayar.hiz; if (!hiz) return; const d = Math.min(sn, .5) * GUNSN * hiz, once = this.gun, lv0 = this.seviye; m.t += sn * hiz;
    this.oncekiL ??= new Float64Array(NL); this.oncekiP ??= new Float64Array(NL); for (let i = 0; i < NL; i++) { this.oncekiP[i] = this.lot(i, 2); }
    this.x.tick(d); for (let i = 0; i < NL; i++) if (this.oncekiP[i] > 0 && this.lot(i, 2) <= 0 && this.lot(i, 0)) this.yay('bitti', i, this.lot(i, 0), this.lot(i, 1));
    if (this.seviye > lv0) this.yay('seviye', this.seviye);
    if (Math.floor(once) !== Math.floor(this.gun)) this.gunluk1(); if (Math.floor(once / 30) !== Math.floor(this.gun / 30)) this.aylik();
    if (this.gun >= m.secim.gun) this.secimYap();
    this.olayT -= sn; if (this.olayT <= 0 && this.O[o.POP] > 9 && this.secimKalan() > 6) { this.olayT = 62 + this.rnd() * 40; const q = olaySec(this); if (q) this.yay('olay', q); }
  }
  gunluk1() {
    this.otomatikYukselt();
    const m = this.m, g = this.gun, n = m.gecici.length; m.gecici = m.gecici.filter(q => q.son > g); if (m.zayif > 0) m.zayif--; if (n !== m.gecici.length || m.zayif === 0) { if (m.zayif === 0) delete m.zayif; this.hesapla(); }
    for (let k = 0; k < 4; k++) { const p = this.S[I.PRICE + k]; this.fiyatHiz[k] = this.fiyatHiz[k] * .9 + (this.rnd() - .5) * .014 + (1 - p) * .004; this.S[I.PRICE + k] = clamp(p + this.fiyatHiz[k], .55, 1.75); }
    m.sirket.forEach(s => { if (!s) return; const hd = 1 + (this.S[I.HAPPY] - 55) * .005 + (15 - this.S[I.RATE]) * .01 + s.lv * .02; s.hiz = s.hiz * .88 + (this.rnd() - .5) * .03 + (hd - s.fiyat) * .006; s.fiyat = clamp(s.fiyat + s.hiz * .6, .35, 2.6); });
    m.ulke.forEach((u, i) => { if (u.pr === 1 && g >= u.prGun) { u.pr = 2; this.haber(`${V.ULKE[i].proje} tamamlandı`, 'iyi'); this.hesapla(); } });
    // yangın yayılır, itfaiye söndürür
    const f = m.felaket; if (f) { f.gun--; if (f.tip === 'yangin') this.x.damage(f.i, .07 / Math.max(.6, this.X[14] * (.5 + this.sayi(30)))); if (f.gun <= 0 || this.lot(f.i, 0) < 1) { m.felaket = null; this.yay('felaketBitti', f); } }
    const y = m.yaris; if (y) { if (this.O[o.GDP] >= y.hedef) { m.yaris = null; m.yarisKazan++; m.itibar++; this.S[I.NUFUZ] += 10; this.haber(`Kalkınma yarışında ${V.ULKE[y.i].ad} geride kaldı`, 'iyi'); this.hesapla(); this.yay('yaris', true, y.i); } else if (g > y.son) { m.yaris = null; this.haber(`${V.ULKE[y.i].ad} yarışı kazandı`, 'kotu'); this.yay('yaris', false, y.i); } }
    V.BASARIM.forEach((b, i) => { if (!m.basarim.includes(i) && b[2](this)) { m.basarim.push(i); this.S[I.NUFUZ] += 6; this.yay('basarim', b); } });
  }
  aylik() {
    const m = this.m, t = m.tarih; t.push([+this.O[o.GDP].toFixed(1), +this.O[o.POP].toFixed(2), +this.S[I.HAPPY].toFixed(1), +this.anket().toFixed(1), +this.S[I.INFL].toFixed(1), +this.O[o.NET].toFixed(3)]); if (t.length > 96) t.splice(0, t.length - 96);
    m.sirket.forEach(s => { if (s) { s.gec.push(+s.fiyat.toFixed(3)); if (s.gec.length > 60) s.gec.shift(); } });
    m.ulke.forEach((u, i) => { u.guc *= 1.0016 + this.rnd() * .0022; const h = V.ULKE[i].rel + (u.el ? 12 : 0) + (u.ti ? 18 : 0) + (u.it ? 30 : 0) + (u.pr === 2 ? 15 : 0); u.rel += (h - u.rel) * .012 + (this.rnd() - .5) * 1.4; if (u.ti && u.rel < 0) { u.ti = 0; this.haber(`${V.ULKE[i].ad} ticaret anlaşmasını askıya aldı`, 'kotu'); this.hesapla(); } });
    let degisti = false; m.bakan.forEach((b, k) => { if (!b) return; b.tec += (b.huy === 3 ? 1.7 : 1) * .035; if (b.tec >= 1 && b.bec < 5) { b.bec++; b.tec = 0; degisti = true; this.haber(`${b.ad} deneyim kazandı`, 'iyi'); } if (b.huy === 2) this.x.add_money(this.O[o.MIN] / 8 * this.S[I.BUD + k] * .2 * 30); }); if (degisti) this.hesapla();
    // üst üste iki ay eksideyse kurtarma kredisi gelir; ülke asla kilitlenmez
    m.eksi = this.para < 0 ? (m.eksi || 0) + 1 : 0; if (m.eksi >= 2) { m.eksi = 0; const k = -this.para + Math.max(25, this.O[o.GDP] * .03); this.S[I.DEBT] = Math.min(this.S[I.DEBT] + k, Math.max(90, this.O[o.GDP] * .5)); this.S[I.MONEY] += k; this.gecici('Kurtarma programı', 'HAPPY-4 NUF*.8', 240); this.haber(`Kurtarma kredisi: ${V.para(k)}`, 'kotu'); this.yay('iflas', k); }
    this.yay('ay');
  }
  // ---------- kayıt ----------
  paket() { return { s: [...this.S], m: this.m, t: Date.now() }; }
  gecerli(d) { return !!d && Array.isArray(d.s) && d.s.length === this.S.length && d.s.every(Number.isFinite) && d.s[0] === this.S[0] && !!d.m?.ulkem; }
  kaydet() { if (this.kilit || !this.m.ulkem) return; try { localStorage.setItem(KEY, JSON.stringify(this.paket())); } catch {} }
  geriYukle(d) { this.S.set(d.s); this.m = Object.assign(yeniMeta(), d.m); if (this.m.v < 2) { if (this.m.gorev > 12) this.m.gorev++; this.m.v = 2; } // cami görevi araya eklendi
    this.m.ayar = Object.assign(yeniMeta().ayar, d.m.ayar); this.hesapla(); }
  oku() { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (!this.gecerli(d)) return false; this.geriYukle(d); this.uzak = Math.max(0, (Date.now() - d.t) / 1000); return true; } catch (e) { console.warn('Kayıt okunamadı', e); return false; } }
  sil() { this.kilit = true; try { localStorage.removeItem(KEY); } catch {} }
  kod() { const b = btoa(unescape(encodeURIComponent(JSON.stringify(this.paket())))); return `BASKAN1.${ozet(b)}.${b}`; }
  kodCoz(t) { const [a, h, b] = String(t).trim().split('.'); if (a !== 'BASKAN1' || !b || ozet(b) !== h) throw Error('Yedek kodu eksik ya da bozuk.'); const d = JSON.parse(decodeURIComponent(escape(atob(b)))); if (!this.gecerli(d)) throw Error('Bu yedek bu oyuna ait değil.'); return d; }
}
const ozet = s => { let h = 7; for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0; return h.toString(36); };
