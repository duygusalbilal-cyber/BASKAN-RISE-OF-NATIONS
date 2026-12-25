#!/bin/sh
# C++ motorlarını tarayıcı için derler
set -e
cd "$(dirname "$0")/.."
W="clang++ --target=wasm32 -std=c++17 -nostdlib -ffreestanding -fvisibility=hidden -Wl,--no-entry -Wl,--export-dynamic"
[ -f engine/libm.cpp ] && M=engine/libm.cpp
$W -O2 -fno-builtin-sin -fno-builtin-exp -o ulke.wasm engine/ulke.cpp $M
$W -O3 -o textures.wasm engine/textures.cpp
