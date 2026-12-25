// Bayrak ve amblem çizimi (SVG). Oyuncunun ülkesi, komşular ve şirket logoları aynı motoru kullanır.
import { RENK } from './veri.js';
const yildiz = (x, y, r, n = 5, k = .42) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * k : r; p += `${(x + Math.cos(a) * q).toFixed(1)},${(y + Math.sin(a) * q).toFixed(1)} `; } return `<polygon points="${p}"/>`; };
/** 40 birimlik kutuya, (0,0) merkezli amblemler */
export const AMB = {
  yok: '', yildiz: yildiz(0, 0, 20), hilal: `<path d="M8 -17A18 18 0 1 0 8 17A14.5 14.5 0 1 1 8 -17Z"/>${yildiz(12, 0, 8)}`, gunes: `<circle r="9"/>${[...Array(12)].map((_, i) => `<polygon points="-2.4,-11.5 2.4,-11.5 0,-20" transform="rotate(${i * 30})"/>`).join('')}`,
  dag: '<path d="M-20 14L-6 -10L0 0L6 -16L20 14Z"/>', basak: `<path d="M-1.5 20V-8H1.5V20Z"/>${[-10, -3, 4, 11].map(y => `<path d="M1 ${y + 5}C10 ${y + 4} 12 ${y - 2} 11 ${y - 7}C4 ${y - 6} 1 ${y - 2} 1 ${y + 5}Z"/><path d="M-1 ${y + 5}C-10 ${y + 4} -12 ${y - 2} -11 ${y - 7}C-4 ${y - 6} -1 ${y - 2} -1 ${y + 5}Z"/>`).join('')}<path d="M0 -20C5 -15 4 -9 0 -7C-4 -9 -5 -15 0 -20Z"/>`,
  cark: `<path fill-rule="evenodd" d="M0-14A14 14 0 1 0 .1-14ZM0-6A6 6 0 1 1-.1-6Z"/>${[...Array(8)].map((_, i) => `<rect x="-3.4" y="-20" width="6.8" height="8" transform="rotate(${i * 45})"/>`).join('')}`,
  capa: '<path d="M0-20A5 5 0 0 0-2-10.6V-7H-9V-3H-2V13C-8 12-13 8-14 2L-19 8C-16 16-8 20 0 20S16 16 19 8L14 2C13 8 8 12 2 13V-3H9V-7H2V-10.6A5 5 0 0 0 0-20ZM0-17A2 2 0 1 1 0-13A2 2 0 1 1 0-17Z"/>', agac: '<path d="M-2.5 20V9H-13C-19 9-20 1-14-1C-18-7-12-13-7-11C-6-19 6-19 7-11C12-13 18-7 14-1C20 1 19 9 13 9H2.5V20Z"/>',
  elmas: '<path d="M0-18L15 0L0 18L-15 0ZM0-9L-7.5 0L0 9L7.5 0Z" fill-rule="evenodd"/>', pusula: '<path d="M0-20L4-4L20 0L4 4L0 20L-4 4L-20 0L-4-4Z"/><path d="M0-9L9 0L0 9L-9 0Z" opacity=".55" transform="rotate(45)"/>',
};
const isik = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; };
export const zit = c => isik(c) > .55 ? '#12305a' : '#f7f4ec';
export function bayrakIc([d, a, b, c, am, ac]) {
  const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`; let s = '', ex = 60, zemin = a, k = .92;
  if (d === 'yatay3') { s = R(0, 0, 120, 27, a) + R(0, 26.6, 120, 27, b) + R(0, 53.3, 120, 27, c); zemin = b; k = .56; } else if (d === 'dikey3') { s = R(0, 0, 40.2, 80, a) + R(40, 0, 40.2, 80, b) + R(80, 0, 40, 80, c); zemin = b; k = .8; } else if (d === 'yatay2') { s = R(0, 0, 120, 40.2, a) + R(0, 40, 120, 40, b); zemin = a; }
  else if (d === 'capraz') { s = R(0, 0, 120, 80, a) + `<polygon points="0,80 0,58 87,0 120,0 120,22 33,80" fill="${b}"/>`; zemin = b; k = .7; } else if (d === 'hac') { s = R(0, 0, 120, 80, a) + R(34, 0, 16, 80, b) + R(0, 32, 120, 16, b) + R(38.5, 0, 7, 80, c) + R(0, 36.5, 120, 7, c); zemin = a; ex = 85; k = .6; } else if (d === 'ucgen') { s = R(0, 0, 120, 40.2, a) + R(0, 40, 120, 40, b) + `<polygon points="0,0 58,40 0,80" fill="${c}"/>`; zemin = c; ex = 20; k = .62; } else if (d === 'gunes') { s = R(0, 0, 120, 80, a) + [...Array(12)].map((_, i) => `<polygon points="60,40 ${60 + Math.cos(i * .5236 - .13) * 110},${40 + Math.sin(i * .5236 - .13) * 110} ${60 + Math.cos(i * .5236 + .13) * 110},${40 + Math.sin(i * .5236 + .13) * 110}" fill="${b}"/>`).join('') + `<circle cx="60" cy="40" r="23" fill="${a}"/>`; } else s = R(0, 0, 120, 80, a);
  return s + (AMB[am] ? `<g transform="translate(${ex},40) scale(${k * 1.25})" fill="${ac || (d === 'gunes' || d === 'duz' ? c : zit(zemin))}">${AMB[am]}</g>` : '');
}
export const bayrakSvg = (f, cls = '') => `<svg class="byr ${cls}" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${bayrakIc(f)}</svg>`;
export const logoSvg = (am, renk) => `<svg class="logo" viewBox="-30 -30 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0-29L25-14.5V14.5L0 29L-25 14.5V-14.5Z" fill="${RENK[renk] || renk}"/><g fill="${zit(RENK[renk] || renk)}" transform="scale(.82)">${AMB[am] || AMB.elmas}</g></svg>`;
/** SVG'yi resme çevirir (3B kumaş için) */
export const bayrakResim = f => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" width="384" height="256">${bayrakIc(f)}</svg>`); });
