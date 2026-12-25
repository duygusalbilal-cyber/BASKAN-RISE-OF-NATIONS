$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'dist-windows'
dotnet publish "$PSScriptRoot/BASKAN.csproj" -c Release -r win-x64 --self-contained true -o $out
if ($LASTEXITCODE -ne 0) { throw 'Derleme başarısız' }
$game = Join-Path $out 'game'
New-Item -ItemType Directory -Force $game | Out-Null
foreach ($name in @('index.html','css','js','fonts','icons','vendor','textures.wasm','ulke.wasm','manifest.webmanifest')) {
 Copy-Item (Join-Path $root $name) $game -Recurse -Force
}
