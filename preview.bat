@echo off
cd /d "%~dp0"
if not exist out\index.html (
  echo Building the album. Please wait...
  call npm install
  call npm run build
)
echo Opening the album. Keep this window open while you look at it.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1"
pause
