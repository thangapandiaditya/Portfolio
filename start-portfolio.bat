@echo off
set "NODEDIR=C:\Users\T.Aditya-TRN0395\AppData\Local\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.20.0-win-x64"
set "PATH=%NODEDIR%;%PATH%"
cd /d "d:\Updated_portofilo"

echo [1/2] Installing dependencies...
call "%NODEDIR%\npm.cmd" install

echo [2/2] Launching Vite development server...
call "%NODEDIR%\npm.cmd" run dev
