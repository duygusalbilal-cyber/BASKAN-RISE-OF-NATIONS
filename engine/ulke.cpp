// BAŞKAN: RISE OF NATIONS ülke simülasyonu (C++17 -> WebAssembly)
// Nüfus, istihdam, enerji, su, mallar, vergi, bütçe, enflasyon, mutluluk ve seçim anketi burada hesaplanır.
// Standart kütüphane kullanmaz. Para birimi: milyon ₺. Nüfus birimi: bin kişi. Zaman birimi: oyun günü.
#ifdef __wasm__
#define API extern "C" __attribute__((visibility("default")))
#else
#define API extern "C"
#endif

namespace {
constexpr int CITY = 4, SLOT = 83, NL = CITY * SLOT, KIND = 38, GOOD = 4, SEC = 6, GRP = 5, MIN = 8;
enum { S_PERAKENDE, S_TARIM, S_SANAYI, S_ENERJI, S_TURIZM, S_TEKNO, S_YOK = -1 };
enum { G_GIDA, G_HAM, G_MAMUL, G_TEKNO, G_YOK = -1 };
struct Def {
    double cost, days, upkeep, jobs, house, power, water, inc, serve;
    int gout; double gamt; int gin; double giamt;
    double health, edu, safe, fun, env, sci, inf, tour, def; int sec, lv;
};
// maliyet, süre, gider/gün, iş(bin), konut(bin), enerji, su, gelir/gün, müşteri(bin) | çıktı malı, girdi malı | sağlık eğitim güvenlik eğlence(bin kişi) çevre | bilim nüfuz turizm savunma | sektör, açılış seviyesi
constexpr Def D[KIND] = {
    {},
    /* 1 mahalle   */ {5, 5, .002, 0, 6, -1, -1, 0, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, .3, 0, 0, 0, 0, S_YOK, 1},
    /* 2 apartman  */ {24, 9, .008, 0, 19, -3, -3, 0, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, -.6, 0, 0, 0, 0, S_YOK, 3},
    /* 3 rezidans  */ {170, 18, .05, 0, 56, -9, -8, .1, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 6, -1.5, 0, 0, 0, 0, S_YOK, 9},
    /* 4 market    */ {7, 5, .008, 1.2, 0, -1, -.5, .11, 12, G_YOK, 0, G_MAMUL, .25, 0, 0, 0, 0, 0, 0, 0, 0, 0, S_PERAKENDE, 1},
    /* 5 kafe      */ {11, 5, .012, 1.4, 0, -1, -1, .165, 16, G_YOK, 0, G_GIDA, .5, 0, 0, 0, 6, 0, 0, 0, .2, 0, S_PERAKENDE, 2},
    /* 6 restoran  */ {34, 8, .03, 2.4, 0, -2, -2, .37, 30, G_YOK, 0, G_GIDA, 1.2, 0, 0, 0, 10, 0, 0, 0, .7, 0, S_PERAKENDE, 4},
    /* 7 galeri    */ {85, 10, .05, 2.6, 0, -2, -.5, .72, 60, G_YOK, 0, G_MAMUL, 1.2, 0, 0, 0, 0, -.5, 0, 0, 0, 0, S_PERAKENDE, 6},
    /* 8 avm       */ {640, 20, .25, 9, 0, -10, -5, 2.7, 190, G_YOK, 0, G_MAMUL, 3.5, 0, 0, 0, 60, -2, 0, 0, 2, 0, S_PERAKENDE, 11},
    /* 9 çiftlik   */ {9, 6, .01, 1.6, 0, -.6, -2, .05, 0, G_GIDA, 9, G_YOK, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, S_TARIM, 1},
    /* 10 sera     */ {90, 12, .08, 3, 0, -5, -3, .22, 0, G_GIDA, 38, G_YOK, 0, 0, 0, 0, 0, 1, .1, 0, 0, 0, S_TARIM, 8},
    /* 11 maden    */ {26, 8, .03, 3, 0, -2, -1.5, .14, 0, G_HAM, 7, G_YOK, 0, 0, 0, 0, 0, -4, 0, 0, 0, 0, S_SANAYI, 3},
    /* 12 fabrika  */ {54, 10, .06, 5, 0, -5, -3, .3, 0, G_MAMUL, 6, G_HAM, 5, 0, 0, 0, 0, -6, 0, 0, 0, 0, S_SANAYI, 4},
    /* 13 termik   */ {22, 9, .06, 1.2, 0, 26, -2, .04, 0, G_YOK, 0, G_HAM, .8, 0, 0, 0, 0, -8, 0, 0, 0, 0, S_ENERJI, 2},
    /* 14 güneş    */ {44, 8, .015, .4, 0, 20, 0, .05, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, S_ENERJI, 5},
    /* 15 rüzgâr   */ {27, 7, .02, .4, 0, 17, 0, .04, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, S_ENERJI, 4},
    /* 16 nükleer  */ {900, 40, .8, 4, 0, 230, -10, .5, 0, G_YOK, 0, G_TEKNO, .2, 0, 0, 0, 0, -2, .3, 0, 0, 0, S_ENERJI, 14},
    /* 17 su       */ {12, 6, .02, .5, 0, -1.5, 34, .01, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, S_YOK, 2},
    /* 18 otel     */ {150, 14, .1, 5, 0, -5, -5, .55, 0, G_YOK, 0, G_GIDA, 1.5, 0, 0, 0, 10, 0, 0, 0, 9, 0, S_TURIZM, 7},
    /* 19 müze     */ {90, 14, .12, 1.4, 0, -2, -1, .12, 0, G_YOK, 0, G_YOK, 0, 0, 40, 0, 90, 1, .15, .02, 6, 0, S_TURIZM, 6},
    /* 20 gar      */ {210, 18, .2, 4, 0, -6, -1, .75, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 20, 5, 0, 0, 5, 0, S_TURIZM, 9},
    /* 21 emlak    */ {26, 6, .015, 1.5, 0, -1, -.5, .2, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, S_TEKNO, 3},
    /* 22 iş mrk.  */ {120, 12, .06, 7, 0, -4, -2, .72, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, -.6, .1, 0, 0, 0, S_TEKNO, 6},
    /* 23 banka    */ {560, 16, .15, 5, 0, -4, -1, 2.1, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, 0, 0, .02, 0, 0, S_TEKNO, 10},
    /* 24 tekno    */ {300, 18, .25, 6, 0, -8, -3, .8, 0, G_TEKNO, 3, G_MAMUL, 1, 0, 0, 0, 0, 1, 1.5, 0, 0, 0, S_TEKNO, 9},
    /* 25 holding  */ {5200, 32, .8, 18, 0, -16, -6, 10.5, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, -1, .5, .06, 1, 0, S_TEKNO, 15},
    /* 26 okul     */ {14, 7, .05, 1.4, 0, -1, -1, 0, 0, G_YOK, 0, G_YOK, 0, 0, 55, 0, 5, .5, .18, 0, 0, 0, S_YOK, 2},
    /* 27 ünivers. */ {130, 16, .3, 3.5, 0, -4, -2, 0, 0, G_YOK, 0, G_YOK, 0, 0, 240, 0, 25, 2, 1.3, .01, .5, 0, S_YOK, 7},
    /* 28 hastane  */ {30, 10, .11, 3, 0, -4, -3, 0, 0, G_YOK, 0, G_YOK, 0, 110, 0, 0, 0, 0, .05, 0, 0, 0, S_YOK, 3},
    /* 29 karakol  */ {17, 7, .05, 1, 0, -1, -.5, 0, 0, G_YOK, 0, G_YOK, 0, 0, 0, 90, 0, 0, 0, 0, 0, .5, S_YOK, 3},
    /* 30 itfaiye  */ {15, 7, .04, .8, 0, -1, -1, 0, 0, G_YOK, 0, G_YOK, 0, 10, 0, 55, 0, 0, 0, 0, 0, 0, S_YOK, 4},
    /* 31 park     */ {4, 4, .006, .1, 0, 0, -.5, 0, 0, G_YOK, 0, G_YOK, 0, 5, 0, 0, 28, 7, 0, 0, .4, 0, S_YOK, 1},
    /* 32 stadyum  */ {200, 20, .25, 3, 0, -8, -4, .6, 0, G_YOK, 0, G_YOK, 0, 10, 0, 0, 330, -1, 0, .03, 4, 0, S_YOK, 8},
    /* 33 saray    */ {40, 14, .06, 1.5, 0, -2, -1, 0, 0, G_YOK, 0, G_YOK, 0, 0, 0, 20, 5, 1, .1, .1, 1, 1, S_YOK, 1},
    /* 34 meclis   */ {90, 16, .15, 2, 0, -3, -1, 0, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, 0, 0, .13, 1, 0, S_YOK, 5},
    /* 35 askerî   */ {170, 18, .35, 4, 0, -5, -2, 0, 0, G_YOK, 0, G_MAMUL, .5, 0, 0, 70, 0, -2, .1, 0, 0, 12, S_YOK, 7},
    /* 36 kule     */ {1600, 28, .3, 2, 0, -6, -1, .8, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 260, 0, .3, .1, 16, 0, S_TURIZM, 12},
    /* 37 uzay     */ {60000, 60, 3, 12, 0, -40, -8, 0, 0, G_YOK, 0, G_TEKNO, 3, 0, 60, 0, 300, -3, 9, .5, 20, 4, S_YOK, 18},
};
// Limanla havaalanı kıyıdaki özel arsalara kurulur; tablo sonunda ayrı durur
constexpr int K_LIMAN = 38, K_HAVA = 39, K_CAMI = 40, KN = 41;
constexpr Def DX[3] = {
    /* 38 liman     */ {260, 18, .2, 7, 0, -6, -2, 1.5, 0, G_GIDA, 8, G_YOK, 0, 0, 0, 0, 0, -3, 0, 0, 2, 1, S_TURIZM, 6},
    /* 39 havaalanı */ {2200, 28, .7, 11, 0, -14, -4, 4.4, 0, G_YOK, 0, G_YOK, 0, 0, 0, 0, 0, -5, 0, .05, 22, 2, S_TURIZM, 12},
    // Sonradan eklenen türler: eski kayıtlar bozulmasın diye numara sona eklenir
    /* 40 cami      */ {24, 9, .012, .3, 0, -.6, -1, 0, 0, G_YOK, 0, G_YOK, 0, 0, 12, 30, 70, 1.5, 0, .03, 1.6, 0, S_YOK, 2},
};
constexpr const Def& def(int k) { return k >= KIND ? DX[k - KIND] : D[k]; }
constexpr double OUTM[6] = {0, 1, 2, 3.2, 4.7, 6.8}, COSTM[6] = {0, 1, 1.9, 5, 13, 34};

// ---- kaydedilen durum ----
enum { VER, MONEY, DAY, SCI, NUFUZ, HAPPY, INFL, RATE, TAXI, TAXC, TAXV, DEBT, EN, XP, EARNED, COLL, WORKS, BUILT, ERA, LEGACY, SPENT, BOOSTT, BOOSTM, IMPORT, PRES, TERM,
       POP = 32, ZONE = 36, OPEN = 40, GR = 44, STK = 50, PRICE = 54, BUD = 60, MSK = 68, AUTO = 76, LOT = 96, F = 5, N = LOT + NL * F };
double S[N];
enum { LK, LL, LP, LC, LH };
double& lot(int i, int f) { return S[LOT + i * F + f]; }
// ---- JS'in yazdığı çarpanlar (yasalar, teknoloji, bakanlar, CEO'lar, miras) ----
enum { M_TAX, M_COST, M_SPEED, M_POWER, M_PUSE, M_FOOD, M_ORE, M_GOODS, M_TECH, M_SCI, M_NUF, M_HAPPY, M_HEALTH, M_EDU, M_SAFE, M_FUN, M_ENV, M_UPK, M_HOUSE, M_TOUR, M_EXP, M_DEF, M_GROW, M_WAGE, M_LAWCOST, M_ALL, M_INFLT, M_SECT = 30, M_GRP = 36, MN = 44 };
double X[MN];
// ---- türetilmiş sonuçlar ----
enum { O_NET, O_TINC, O_TCORP, O_TVAT, O_BIZ, O_TOUR, O_EXP, O_IMP, O_UPK, O_MIN, O_INT, O_LAW, O_GDP, O_POP, O_POLL, O_TARGET, O_JOBS, O_WORK, O_TOURN, O_DEF, O_SCI, O_NUF, O_TAXAVG, O_PEND, O_STORE,
       O_H = 26, O_GP = 40, O_GC = 44, O_SECI = 48, O_SECN = 54, O_CITY = 60, OC = 20, ON = O_CITY + CITY * OC };
double O[ON];
enum { C_CAP, C_JOBS, C_WORK, C_PP, C_PC, C_WP, C_WC, C_HEALTH, C_EDU, C_SAFE, C_FUN, C_ENV, C_HAPPY, C_SERVE, C_BIZ, C_N, C_TARGET, C_POLL };
// şehir özellikleri: gıda, hammadde, güneş/rüzgâr, turizm, teknoloji, sanayi
constexpr double CM[CITY][6] = {{1, 1, 1, 1, 1, 1}, {1.1, .6, 1.15, 1.7, .9, .8}, {.6, 1.8, .9, 1.15, 1, 1.4}, {.5, 1.2, 1.7, .9, 1.6, 1}};
int cnt[KN];

double fl(double x) { return __builtin_floor(x); }
double mn(double a, double b) { return a < b ? a : b; }
double mx(double a, double b) { return a > b ? a : b; }
double cl(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
double ss(double a, double b, double x) { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
double sat(double c, double n) { return n <= 0 ? 1 : cl(c / n, 0, 1.6); }
bool okL(int i) { return i >= 0 && i < NL; }
bool okK(int k) { return k > 0 && k < KN; }
int lvl() { return 1 + (int)fl(__builtin_sqrt(S[XP] / 26)); }
void earn(double x) { S[MONEY] += x; if (x > 0) S[EARNED] += x; }
double boost() { return S[BOOSTT] > 0 ? S[BOOSTM] : 1; }
double cm(int c, int k) { switch (k) { case 9: case 10: return CM[c][0]; case 11: return CM[c][1]; case 14: case 15: return CM[c][2]; case 24: return CM[c][4]; case 12: return CM[c][5]; default: return 1; } }

/** d gün ilerlet; d = 0 yalnızca göstergeleri tazeler */
void step(double d) {
    for (double& o : O) o = 0;
    for (int& c : cnt) c = 0;
    const double season = 1 + .35 * __builtin_sin((fl(S[DAY] / 30) - 3) / 12 * 6.2832); // yazın turizm artar
    double gp[GOOD] = {}, gc[GOOD] = {}, have[GOOD], totPop = 0, hap = 0, taxBiz = 0, jobsT = 0, workT = 0, upk = 0, sci = 0, nuf = 0, tour = 0, defn = 0, store = 120, wages = 0;
    for (int c = 0; c < CITY; c++) totPop += S[POP + c];
    for (int g = 0; g < GOOD; g++) have[g] = S[STK + g] > .5 || S[IMPORT] > 0 ? 1 : .3;
    const double early = ss(12, 110, totPop), olgun = ss(80, 1200, totPop); // genç ülkede devlet ucuzdur
    double H[12] = {};
    const double taxAvg = (S[TAXI] * 1.2 + S[TAXC] * .5 + S[TAXV] * 1.1) / 2.8;
    for (int c = 0; c < CITY; c++) {
        double* o = O + O_CITY + c * OC;
        if (S[OPEN + c] < .5) continue;
        double serve = 0, pol = 0;
        for (int q = 0; q < SLOT; q++) { // 1. tur: kapasiteler
            int i = c * SLOT + q, k = (int)lot(i, LK); if (!k) continue;
            cnt[k]++; const Def& e = def(k);
            if (lot(i, LP) > 0) { lot(i, LP) = mx(0, lot(i, LP) - d * X[M_SPEED]); if (lot(i, LP) <= 0) { lot(i, LL)++; S[BUILT]++; S[XP] += 1.5 + __builtin_sqrt(e.cost) * (.5 + .35 * lot(i, LL)); } }
            int l = (int)lot(i, LL); if (l < 1) continue;
            double m = OUTM[l], h = lot(i, LH), x = m * h; o[C_N]++;
            o[C_CAP] += e.house * x * X[M_HOUSE]; o[C_JOBS] += e.jobs * m;
            if (e.power > 0) o[C_PP] += e.power * x * X[M_POWER] * cm(c, k); else o[C_PC] -= e.power * (.55 + .45 * m) * X[M_PUSE];
            if (e.water > 0) o[C_WP] += e.water * x; else o[C_WC] -= e.water * (.55 + .45 * m);
            serve += e.serve * x; o[C_HEALTH] += e.health * x * X[M_HEALTH]; o[C_EDU] += e.edu * x * X[M_EDU]; o[C_SAFE] += e.safe * x * X[M_SAFE]; o[C_FUN] += e.fun * x * X[M_FUN];
            pol += (e.env > 0 ? e.env * (.5 + .5 * m) : e.env * m / X[M_ENV]);
            upk += e.upkeep * m * (1 + (e.inc > 0 ? .5 : 2) * olgun); defn += e.def * x; if (k == K_LIMAN) store += 300 * m;
        }
        double P = S[POP + c]; o[C_WORK] = P * .48; o[C_SERVE] = serve; o[C_ENV] = pol;
        double staff = o[C_JOBS] > 0 ? mn(1, o[C_WORK] / o[C_JOBS]) : 1, emp = o[C_WORK] > 0 ? mn(1, (o[C_JOBS] + 1.2) / o[C_WORK]) : 1;
        double pw = o[C_PC] > 0 ? mn(1, o[C_PP] / o[C_PC]) : 1, wt = o[C_WC] > 0 ? mn(1, o[C_WP] / o[C_WC]) : 1;
        double run = (.25 + .75 * pw) * (.5 + .5 * wt) * (.35 + .65 * staff), dem = serve > 0 ? cl(P / serve, .15, 1) : 1;
        double rateFx = 1 - (S[RATE] - 15) * .006, corpFx = 1 - mx(0, S[TAXC] - 15) * .012, hapFx = .72 + S[HAPPY] / 100 * .5;
        for (int q = 0; q < SLOT; q++) { // 2. tur: üretim ve gelir
            int i = c * SLOT + q, k = (int)lot(i, LK), l = (int)lot(i, LL); if (!k || l < 1) continue;
            const Def& e = def(k); double m = OUTM[l], h = lot(i, LH), secm = e.sec >= 0 ? X[M_SECT + e.sec] : 1, x = m * h * run * cm(c, k), in = 1;
            if (e.gin >= 0) { gc[e.gin] += e.giamt * m * run; in = have[e.gin]; }
            if (e.gout >= 0) gp[e.gout] += e.gamt * x * in * (.5 + .5 * secm) * X[M_FOOD + e.gout];
            sci += e.sci * m * h * (.4 + .6 * run); nuf += e.inf * m; tour += e.tour * m * h * CM[c][3];
            if (e.inc > 0) {
                double r = e.inc * (e.cost > 60 ? .72 : 1) * x * (e.serve > 0 ? dem : 1) * (.45 + .55 * in) * secm * X[M_ALL] * rateFx * corpFx * hapFx * boost(); o[C_BIZ] += r; if (e.sec >= 0) { O[O_SECI + e.sec] += r; O[O_SECN + e.sec]++; }
                taxBiz += r;
                if (e.sec < 0 || S[AUTO + e.sec] > .5) { O[O_BIZ] += r; earn(r * d); }
                else { double cap = e.inc * m * 40 * secm; lot(i, LC) = mn(mx(cap, lot(i, LC)), lot(i, LC) + r * d); O[O_PEND] += lot(i, LC); }
            }
        }
        wages += mn(o[C_WORK], o[C_JOBS] + 1.2) * (1 + .25 * mn(1, sat(o[C_EDU], P)));
        jobsT += o[C_JOBS]; workT += o[C_WORK];
        // mutluluk bileşenleri
        double want = 1 - early * .0; (void)want;
        double hh[12];
        hh[0] = P > .1 ? cl((o[C_CAP] / P - 1) * 16, -7, 6) : 4;
        hh[1] = cl((emp - .88) * 55, -22, 6.5);
        hh[2] = early * cl((sat(o[C_HEALTH], P) - .62) * 17, -10, 8);
        hh[3] = early * cl((sat(o[C_EDU], P) - .6) * 15, -8, 7);
        hh[4] = early * cl((sat(o[C_SAFE], P) - .6) * 15, -9, 7);
        hh[5] = early * cl((sat(o[C_FUN], P) - .45) * 14, -6, 9);
        hh[6] = cl(pol / (6 + P * .045) * 9 + (X[M_ENV] - 1) * 4, -12, 9);
        hh[7] = -(taxAvg - 17) * (taxAvg > 17 ? .95 : .7);
        hh[8] = -20 * (1 - pw) - 15 * (1 - wt);
        hh[9] = S[STK + G_GIDA] < 1 ? (S[IMPORT] > 0 ? -2.5 : -20) : 2;
        hh[10] = -cl((S[INFL] - 6) * .55, -2, 22);
        hh[11] = X[M_HAPPY];
        double h = 50 - cl(totPop / (totPop + 700) * 15, 0, 15); for (int j = 0; j < 12; j++) { h += hh[j]; H[j] += hh[j] * P; }
        o[C_HAPPY] = cl(h, 2, 99); hap += o[C_HAPPY] * P;
        o[C_TARGET] = o[C_CAP] * cl(.42 + S[HAPPY] / 100 * .85, .4, 1) * (.72 + .28 * emp); // iş ve huzur varsa evler dolar
        if (P > .001 || o[C_CAP] > 0) S[POP + c] = mx(0, P + (o[C_TARGET] - P) * (1 - __builtin_exp(-d * (o[C_TARGET] > P ? .028 * X[M_GROW] : .012))));
        gc[G_GIDA] += P * .15; gc[G_MAMUL] += P * .012;
    }
    // mallar: tüketim, ihracat, ithalat
    double tr = 0, im = 0;
    static constexpr double PR[GOOD] = {.012, .022, .055, .24};
    for (int g = 0; g < GOOD; g++) {
        double net = (gp[g] - gc[g]), p = PR[g] * S[PRICE + g] * X[M_EXP], &s = S[STK + g];
        s += net * d; double keep = store * .5;
        if (s > keep && net > 0) { double q = mn(s - keep, net * d * 1.15); s -= q; earn(q * p); }
        if (s > keep * .999 && net > 0) tr += net * p;
        if (s < 0) { if (S[IMPORT] > 0) { S[MONEY] += s * PR[g] * S[PRICE + g] * 1.45; } s = 0; }
        if (s < .5 && net < 0 && S[IMPORT] > 0) im -= net * PR[g] * S[PRICE + g] * 1.45;
        s = mn(s, store); O[O_GP + g] = gp[g]; O[O_GC + g] = gc[g];
    }
    // vergi ve giderler
    double w = X[M_WAGE] * X[M_TAX] * X[M_ALL] * boost(), inflCost = 1 + S[INFL] * .006;
    O[O_TINC] = wages * .0125 * S[TAXI] / 18 * w; O[O_TCORP] = taxBiz * .38 * S[TAXC] / 18 * X[M_TAX]; O[O_TVAT] = totPop * .0021 * S[TAXV] / 18 * w * (.6 + S[HAPPY] / 160);
    const double kurucu = .16 * (1 - ss(6, 40, totPop)); // kuruluş yardımı: ilk vatandaşlar gelene kadar
    O[O_TINC] += kurucu;
    O[O_TOUR] = tour * .032 * X[M_TOUR] * season * (.5 + S[HAPPY] / 120) * X[M_ALL]; O[O_TOURN] = tour * 2.1 * X[M_TOUR] * season;
    O[O_UPK] = upk * X[M_UPK] * inflCost; double b = 0; for (int m = 0; m < MIN; m++) b += S[BUD + m]; O[O_MIN] = totPop * (.00012 + .00045 * olgun) * b; O[O_LAW] = X[M_LAWCOST] * totPop * .001;
    O[O_INT] = S[DEBT] * (S[RATE] * .55 + 3) / 100 / 120; O[O_EXP] = tr; O[O_IMP] = im;
    O[O_NET] = O[O_TINC] + O[O_TCORP] + O[O_TVAT] + O[O_TOUR] + O[O_BIZ] + tr - im - O[O_UPK] - O[O_MIN] - O[O_LAW] - O[O_INT];
    earn((O[O_TINC] + O[O_TCORP] + O[O_TVAT] + O[O_TOUR]) * d); S[MONEY] -= (O[O_UPK] + O[O_MIN] + O[O_LAW] + O[O_INT]) * d;
    O[O_GDP] = (wages * .035 + taxBiz * 2.1 + O[O_TOUR] * 2 + tr * 1.5) * 360; // yıllık, milyon ₺
    O[O_POP] = totPop; O[O_JOBS] = jobsT; O[O_WORK] = workT; O[O_TAXAVG] = taxAvg; O[O_STORE] = store;
    O[O_SCI] = (sci + .06) * X[M_SCI]; O[O_NUF] = (nuf + .02) * X[M_NUF] * (.6 + S[HAPPY] / 125); O[O_DEF] = (defn + 2) * X[M_DEF];
    S[SCI] += O[O_SCI] * d; S[NUFUZ] = mn(999, S[NUFUZ] + O[O_NUF] * d);
    if (totPop > .01) { hap /= totPop; for (int j = 0; j < 12; j++) O[O_H + j] = H[j] / totPop; } else hap = 60;
    O[O_TARGET] = hap; S[HAPPY] += (hap - S[HAPPY]) * (1 - __builtin_exp(-d * .06));
    // enflasyon: faiz düşükse ve bütçe açık verirse yükselir
    double it = cl(6 + (15 - S[RATE]) * .75 + (O[O_NET] < 0 ? 5 : 0) + (S[MONEY] < 0 ? 12 : 0) + X[M_INFLT], 1, 60); S[INFL] += (it - S[INFL]) * (1 - __builtin_exp(-d * .02));
    // halk grupları: işçiler, iş dünyası, çevreciler, gençler, emekliler
    double g[GRP] = {hap + O[O_H + 1] * 1.6 - (S[TAXI] - 18) * .9, hap + (15 - S[TAXC]) * 1.3 + (15 - S[RATE]) * .8 - mx(0, S[INFL] - 8) * .5, hap * .5 + 26 + O[O_H + 6] * 3.2, hap + O[O_H + 3] * 1.2 + O[O_H + 5] * 1.3 - 4, hap + O[O_H + 2] * 1.9 - mx(0, S[INFL] - 8) * .9 + O[O_H + 4] * .7};
    static constexpr double W[GRP] = {.3, .16, .14, .22, .18}; double poll = 0;
    for (int j = 0; j < GRP; j++) { S[GR + j] += (cl(g[j] + X[M_GRP + j], 1, 99) - S[GR + j]) * (1 - __builtin_exp(-d * .035)); poll += W[j] * S[GR + j]; }
    O[O_POLL] = cl(poll * .94 + 1, 1, 98); // 52 civarı memnuniyet başa baş seçim demektir
    S[DAY] += d; S[EN] = mn(100, S[EN] + d * .42);
    if (S[BOOSTT] > 0) S[BOOSTT] = mx(0, S[BOOSTT] - d);
}
}

API double* state() { return S; }
API int state_size() { return N; }
API double* mods() { return X; }
API int mods_size() { return MN; }
API double* out() { return O; }
API int out_size() { return ON; }
API int kinds() { return KN; }
/** Arayüz tabloyu buradan okur; sayılar iki yerde yazılmaz */
API double def_get(int k, int f) {
    if (!okK(k)) return 0; const Def& e = def(k);
    const double v[] = {e.cost, e.days, e.upkeep, e.jobs, e.house, e.power, e.water, e.inc, e.serve, (double)e.gout, e.gamt, (double)e.gin, e.giamt, e.health, e.edu, e.safe, e.fun, e.env, e.sci, e.inf, e.tour, e.def, (double)e.sec, (double)e.lv};
    return f >= 0 && f < 24 ? v[f] : 0;
}
API double out_mult(int l) { return l >= 0 && l < 6 ? OUTM[l] : 0; }
API void mods_reset() { for (double& x : X) x = 1; X[M_HAPPY] = X[M_LAWCOST] = X[M_INFLT] = 0; for (int j = 0; j < GRP; j++) X[M_GRP + j] = 0; }
API void reset_all() {
    for (double& x : S) x = 0;
    S[VER] = 1; S[MONEY] = 95; S[HAPPY] = 62; S[INFL] = 6; S[RATE] = 15; S[TAXI] = 18; S[TAXC] = 15; S[TAXV] = 16; S[EN] = 100; S[BOOSTM] = 1; S[IMPORT] = 1; S[NUFUZ] = 10; S[TERM] = 1; S[DAY] = 90; 
    for (int g = 0; g < GRP; g++) S[GR + g] = 58;
    for (int g = 0; g < GOOD; g++) { S[STK + g] = g == 0 ? 60 : g == 3 ? 0 : 30; S[PRICE + g] = 1; }
    for (int m = 0; m < MIN; m++) { S[BUD + m] = 1; S[MSK + m] = 0; }
    S[OPEN] = 1; S[ZONE] = 1 << 4;
    mods_reset();
}
API void tick(double d) { if (!(d >= 0)) return; if (d > 5) d = 5; while (d > .5) { step(.5); d -= .5; } step(d); }
API int level() { return lvl(); }
API double level_progress() { double l = lvl() - 1, a = 26 * l * l, z = 26 * (l + 1) * (l + 1); return (S[XP] - a) / (z - a); }
API int kind_count(int k) { return okK(k) ? cnt[k] : 0; }
API double infl_cost() { return 1 + S[INFL] * .006; }
API double build_cost(int k) { return okK(k) ? def(k).cost * X[M_COST] * infl_cost() * (1 + (k <= 3 ? .075 : k == 31 ? .04 : .17) * cnt[k]) : 0; }
API double build_days(int k, int l) { return okK(k) ? def(k).days * (1 + .9 * (l - 1)) : 0; }
/** Seviye atlatma bedeli; en üst seviyede -1 */
API double upgrade_cost(int i) { if (!okL(i)) return -1; int k = (int)lot(i, LK), l = (int)lot(i, LL); return !k || l < 1 || l > 4 ? -1 : def(k).cost * COSTM[l + 1] * X[M_COST] * infl_cost(); }
/** 0 tamam, 1 arsa dolu ya da kapalı, 2 para yetmiyor, 3 seviye yetmiyor, 4 bu tür arsaya kurulmaz, 5 tek olmalı */
API int can_build(int i, int k) {
    if (!okL(i) || !okK(k)) return 1; int c = i / SLOT, q = i % SLOT; if (S[OPEN + c] < .5 || lot(i, LK) > 0) return 1;
    if (q == 81 ? k != K_LIMAN : q == 82 ? k != K_HAVA : k == K_LIMAN || k == K_HAVA) return 4;
    if (q < 81) { int z = (q / 9 / 3) * 3 + (q % 9) / 3; if (!((int)S[ZONE + c] >> z & 1)) return 1; }
    if ((k == 33 || k == 34 || k == 37) && cnt[k] > 0) return 5;
    if (lvl() < def(k).lv) return 3;
    return S[MONEY] < build_cost(k) ? 2 : 0;
}
API int build(int i, int k) {
    int r = can_build(i, k); if (r) return r; double c = build_cost(k); S[MONEY] -= c; S[SPENT] += c;
    lot(i, LK) = k; lot(i, LL) = 0; lot(i, LP) = build_days(k, 1); lot(i, LC) = 0; lot(i, LH) = 1; cnt[k]++; return 0;
}
API int upgrade(int i) {
    double c = upgrade_cost(i); if (c < 0 || lot(i, LP) > 0) return 1; if (S[MONEY] < c) return 2;
    S[MONEY] -= c; S[SPENT] += c; lot(i, LP) = build_days((int)lot(i, LK), (int)lot(i, LL) + 1); return 0;
}
API double sell_value(int i) { if (!okL(i) || lot(i, LK) < 1) return 0; double v = 0; for (int l = 1; l <= (int)lot(i, LL); l++) v += def((int)lot(i, LK)).cost * COSTM[l]; return v * .4; }
API int demolish(int i) { if (!okL(i) || lot(i, LK) < 1 || lot(i, LK) == 33) return 0; S[MONEY] += sell_value(i); for (int f = 0; f < F; f++) lot(i, f) = 0; step(0); return 1; }
API double repair_cost(int i) { return okL(i) && lot(i, LK) > 0 && lot(i, LL) > 0 ? def((int)lot(i, LK)).cost * OUTM[(int)lot(i, LL)] * .3 * (1 - lot(i, LH)) : 0; }
API int repair(int i) { double c = repair_cost(i); if (c <= 0 || c > S[MONEY]) return 0; S[MONEY] -= c; lot(i, LH) = 1; return 1; }
API void damage(int i, double x) { if (okL(i) && lot(i, LL) > 0) lot(i, LH) = cl(lot(i, LH) - x, .15, 1); }
API double collect(int i) { if (!okL(i)) return 0; double v = lot(i, LC); if (v <= 0) return 0; lot(i, LC) = 0; earn(v); S[COLL]++; S[XP] += .15; return v; }
API double zone_cost(int c) { int n = 0, z = (int)S[ZONE + c]; while (z) { n += z & 1; z >>= 1; } double b = 45; for (int i = 1; i < n; i++) b *= 2.7; return b * (1 + c * .5) * infl_cost(); }
API int open_zone(int c, int z) {
    if (c < 0 || c >= CITY || z < 0 || z > 8 || S[OPEN + c] < .5 || (int)S[ZONE + c] >> z & 1) return 1; double p = zone_cost(c); if (S[MONEY] < p) return 2;
    S[MONEY] -= p; S[ZONE + c] = (int)S[ZONE + c] | 1 << z; S[XP] += 12; return 0;
}
API double city_cost(int c) { constexpr double P[CITY] = {0, 900, 9000, 70000}; return c > 0 && c < CITY ? P[c] : 0; }
API int city_level(int c) { constexpr int P[CITY] = {1, 8, 13, 17}; return c >= 0 && c < CITY ? P[c] : 99; }
API int open_city(int c) { if (c < 1 || c >= CITY || S[OPEN + c] > .5) return 1; if (lvl() < city_level(c)) return 3; if (S[MONEY] < city_cost(c)) return 2; S[MONEY] -= city_cost(c); S[OPEN + c] = 1; S[ZONE + c] = 1 << 4; S[XP] += 60; return 0; }
API double work_reward() { return mx(.4, mx(0, O[O_NET]) * 1.1 + O[O_TINC] * .5); }
API double work() { if (S[EN] < 5) return 0; S[EN] -= 5; double v = work_reward(); earn(v); S[WORKS]++; S[XP] += .3; return v; }
API void add_money(double x) { if (x > 0 && x < 1e15) earn(x); }
API int spend(double x) { if (!(x >= 0) || x > S[MONEY]) return 0; S[MONEY] -= x; return 1; }
API void add_xp(double x) { if (x > 0) S[XP] += x; }
API void set_boost(double m, double d) { S[BOOSTM] = m; S[BOOSTT] = d; }
API double loan_limit() { return mx(40, O[O_GDP] * .35) - S[DEBT]; }
API int loan(double x) { if (!(x > 0) || x > loan_limit() + .01) return 0; S[DEBT] += x; S[MONEY] += x; return 1; }
API double pay_debt(double x) { x = mn(mn(x, S[DEBT]), mx(0, S[MONEY])); S[DEBT] -= x; S[MONEY] -= x; if (S[DEBT] < .001) S[DEBT] = 0; return x; }
/** Mal alım satımı: q > 0 al, q < 0 sat. Dönen değer kasadaki değişimdir */
API double trade(int g, double q) {
    if (g < 0 || g >= GOOD) return 0; constexpr double PR[GOOD] = {.012, .022, .055, .24}; double p = PR[g] * S[PRICE + g];
    if (q > 0) { q = mn(q, O[O_STORE] - S[STK + g]); q = mn(q, S[MONEY] / (p * 1.12)); if (q <= 0) return 0; S[STK + g] += q; S[MONEY] -= q * p * 1.12; return -q * p * 1.12; }
    q = mn(-q, S[STK + g]); if (q <= 0) return 0; S[STK + g] -= q; earn(q * p * X[M_EXP]); return q * p * X[M_EXP];
}
/** Çevrimdışı gelir: günlük net gelirin dörtte biri, en çok 4 saat */
API double offline_income(double sec) { step(0); return mx(0, O[O_NET]) * mn(sec, 4 * 3600) * 1.2 * .25; }
