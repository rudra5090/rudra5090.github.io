@echo off
setlocal enabledelayedexpansion
title Rudra Portfolio - Phone Preview
cd /d "%~dp0"

echo.
echo  ============================================================
echo    RUDRA PORTFOLIO  -  preview on your phone
echo  ============================================================
echo.
echo  STEP 1  Connect your phone to the SAME Wi-Fi as this PC.
echo.
echo  STEP 2  On your phone, open Chrome and type one of these
echo          addresses (the one starting 192.168 usually works):
echo.

set FOUND=0
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address" /c:"IPv4-Adresse" /c:"IPv4"') do (
  set FOUND=1
  call :show %%a
)
if "!FOUND!"=="0" (
  echo      [Could not read your IP automatically.]
  echo      Open a new Command Prompt, type:  ipconfig
  echo      Find "IPv4 Address" and use:  http://THAT-NUMBER:8000
)

echo.
echo  STEP 3  Keep THIS WINDOW OPEN while you browse on the phone.
echo          Press Ctrl+C here when you are done.
echo.
echo  ------------------------------------------------------------
echo.

python -m http.server 8000 2>nul
if errorlevel 1 (
  echo  "python" did not work - trying "py" instead...
  echo.
  py -m http.server 8000
)

echo.
echo  Server stopped.
echo  If BOTH commands failed, Python is not installed.
echo  Install it from https://www.python.org/downloads/
echo  and tick "Add python.exe to PATH" during setup.
echo.
pause
exit /b

:show
echo      http://%1:8000
exit /b
