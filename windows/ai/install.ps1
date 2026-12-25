$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
py -3.11 -m venv .venv
if ($LASTEXITCODE -ne 0) { throw 'Python 3.11 gerekli' }
& ./.venv/Scripts/python.exe -m pip install -r requirements.txt chatterbox-tts
if ($LASTEXITCODE -ne 0) { throw 'AI bağımlılıkları kurulamadı' }
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Write-Warning 'FFmpeg PATH üzerinde bulunamadı' }
Write-Host 'ComfyUI, model ağırlıkları ve API workflow dosyaları ayrıca kurulmalıdır.'
