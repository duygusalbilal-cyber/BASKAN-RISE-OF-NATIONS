// C++ motoruna (ulke.wasm) ince köprü. Tarayıcıda ve Node sınamalarında aynı dosya çalışır.
export const I = { VER: 0, MONEY: 1, DAY: 2, SCI: 3, NUFUZ: 4, HAPPY: 5, INFL: 6, RATE: 7, TAXI: 8, TAXC: 9, TAXV: 10, DEBT: 11, EN: 12, XP: 13, EARNED: 14, COLL: 15, WORKS: 16, BUILT: 17, ERA: 18, LEGACY: 19, SPENT: 20, BOOSTT: 21, BOOSTM: 22, IMPORT: 23, PRES: 24, TERM: 25, POP: 32, ZONE: 36, OPEN: 40, GR: 44, STK: 50, PRICE: 54, BUD: 60, MSK: 68, AUTO: 76, LOT: 96 };
export const LF = { K: 0, L: 1, P: 2, C: 3, H: 4 }, SLOT = 83, NL = 332;
export const o = { NET: 0, TINC: 1, TCORP: 2, TVAT: 3, BIZ: 4, TOUR: 5, EXP: 6, IMP: 7, UPK: 8, MIN: 9, INT: 10, LAW: 11, GDP: 12, POP: 13, POLL: 14, TARGET: 15, JOBS: 16, WORK: 17, TOURN: 18, DEF: 19, SCI: 20, NUF: 21, TAXAVG: 22, PEND: 23, STORE: 24, H: 26, GP: 40, GC: 44, SECI: 48, SECN: 54, CITY: 60 }, OC = 20;
export const C = { CAP: 0, JOBS: 1, WORK: 2, PP: 3, PC: 4, WP: 5, WC: 6, HEALTH: 7, EDU: 8, SAFE: 9, FUN: 10, ENV: 11, HAPPY: 12, SERVE: 13, BIZ: 14, N: 15, TARGET: 16 };
const M = ['TAX', 'COST', 'SPEED', 'POWER', 'PUSE', 'FOOD', 'ORE', 'GOODS', 'TECH', 'SCI', 'NUF', 'HAPPY', 'HEALTH', 'EDU', 'SAFE', 'FUN', 'ENV', 'UPK', 'HOUSE', 'TOUR', 'EXP', 'DEF', 'GROW', 'WAGE', 'LAWCOST', 'ALL', 'INFLT'];
const MI = Object.fromEntries(M.map((k, i) => [k, i])); for (let i = 0; i < 6; i++) MI['SEC' + i] = 30 + i; for (let i = 0; i < 5; i++) MI['GRP' + i] = 36 + i;
export const DEF = ['cost', 'days', 'upkeep', 'jobs', 'house', 'power', 'water', 'inc', 'serve', 'gout', 'gamt', 'gin', 'giamt', 'health', 'edu', 'safe', 'fun', 'env', 'sci', 'inf', 'tour', 'def', 'sec', 'lv'];
export async function motorYukle(bytes) {
  const x = (await WebAssembly.instantiate(bytes, {})).instance.exports, b = x.memory.buffer;
  const S = new Float64Array(b, x.state(), x.state_size()), X = new Float64Array(b, x.mods(), x.mods_size()), O = new Float64Array(b, x.out(), x.out_size());
  x.reset_all(); const def = []; for (let k = 1; k < x.kinds(); k++) def[k] = Object.fromEntries(DEF.map((n, f) => [n, x.def_get(k, f)]));
  /** 'TAX*1.1 HAPPY+3' biçimindeki etkileri çarpan dizisine işler; g etki gücü (0..1) */
  const etki = (fx, g = 1) => { if (!fx) return; for (const t of fx.split(' ')) { const m = /^([A-Z]+\d?)([*+-])([\d.]+)$/.exec(t); if (!m || !(m[1] in MI)) throw Error('Bilinmeyen etki: ' + t); const i = MI[m[1]], v = +m[3]; if (m[2] === '*') X[i] *= 1 + (v - 1) * g; else X[i] += (m[2] === '-' ? -v : v) * g; } };
  return { x, S, X, O, def, etki, MI };
}
