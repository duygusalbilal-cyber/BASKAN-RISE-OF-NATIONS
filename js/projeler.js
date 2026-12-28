import {I,o} from './motor.js';

export const projeler=[
  {ad:'Anadolu hızlı tren hattı',taban:45,gun:90,fx:'TOUR*1.18 EXP*1.08',getiri:'Turizm +%18 · İhracat +%8'},
  {ad:'Güneş enerjisi kuşağı',taban:30,gun:60,fx:'POWER*1.2 ENV+2',getiri:'Enerji üretimi +%20 · Çevre +2'},
  {ad:'Ulusal araştırma ağı',taban:60,gun:120,fx:'SCI*1.25 TECH*1.12',getiri:'Bilim +%25 · Teknoloji üretimi +%12'},
  {ad:'Bölgesel hastaneler',taban:35,gun:75,fx:'HEALTH+6 HAPPY+2',getiri:'Sağlık +6 · Memnuniyet +2'}
];
export function butce(g,i){
  return Math.ceil(Math.max(projeler[i].taban,g.O[o.GDP]*.04));
}
export function baslat(g,i){
  const q=projeler[i];
  if(!q||!Number.isInteger(i)||g.m.santiye||g.m.eserler?.includes(i))return 'Proje uygun değil';
  const tutar=butce(g,i);
  if(!g.x.spend(tutar))return 'Bütçe yetersiz';
  g.m.santiye={i,tutar,bas:g.gun,son:g.gun+Math.ceil(q.gun/3),asama:0};
  g.haber(q.ad+' için etüt başladı');
  return 'Etüt başladı';
}
export function karar(g,secim){
  const a=g.m.santiye;
  if(a?.asama!==1||![0,1,2].includes(secim))return 'Karar aşamasında değilsin';
  const q=projeler[a.i];
  if(secim===2){
    delete g.m.santiye;
    g.haber(q.ad+' iptal edildi. Etüt bedeli harcandı.','kotu');
    return 'Proje iptal edildi';
  }
  if(secim===1){
    if(g.S[I.NUFUZ]<8)return '8 nüfuz gerekiyor';
    g.S[I.NUFUZ]-=8;
  }
  a.bas=g.gun;
  a.son=g.gun+Math.ceil(q.gun*(secim?1:2)/3);
  a.asama=2;
  g.haber(q.ad+' inşaatı başladı');
  return 'İnşaat başladı';
}
export function ilerle(g){
  const a=g.m.santiye;
  if(!a||a.asama===1||Math.floor(g.gun)<Math.ceil(a.son))return;
  const q=projeler[a.i];
  if(a.asama===0){
    a.asama=1;
    g.haber(q.ad+' için Görevler bölümünde ihale kararı bekleniyor.');
    return;
  }
  (g.m.eserler??=[]).push(a.i);
  delete g.m.santiye;
  g.x.add_xp(20);
  g.hesapla();
  g.haber(q.ad+' açıldı. '+q.getiri,'iyi');
}
