// wasm32 için küçük matematik: standart kütüphane bağlanmaz
extern "C" double exp(double x) {
    if (x < -700) return 0; if (x > 700) x = 700;
    double k = __builtin_floor(x / 0.6931471805599453 + .5), r = x - k * 0.6931471805599453, t = 1, s = 1;
    for (int i = 1; i < 14; i++) { t *= r / i; s += t; }
    for (; k > 0; k--) s *= 2; for (; k < 0; k++) s *= .5; return s;
}
extern "C" double sin(double x) {
    x -= __builtin_floor(x / 6.283185307179586 + .5) * 6.283185307179586; double t = x, s = x;
    for (int i = 1; i < 12; i++) { t *= -x * x / ((2 * i) * (2 * i + 1)); s += t; } return s;
}
