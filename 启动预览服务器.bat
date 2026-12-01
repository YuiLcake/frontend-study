@echo off
chcp 65001 >nul
title Frontend Study - Local Preview Server (port 8123)
cd /d "%~dp0"

echo ==========================================================
echo   Frontend Study  --  Local Preview Server
echo ==========================================================
echo.
echo   Courseware (Day 29) :
echo   http://localhost:8123/02-javascript/day29/index.html
echo.
echo   Demos (Day 29)      :
echo   http://localhost:8123/02-javascript/day29/demo.html
echo.
echo   Site root           :
echo   http://localhost:8123/
echo.
echo ----------------------------------------------------------
echo   KEEP THIS WINDOW OPEN while browsing.
echo   Close it (or press Ctrl+C) to stop the server.
echo ----------------------------------------------------------
echo.

set "PY=C:\Python315\python.exe"
if not exist "%PY%" set "PY=python"

"%PY%" -m http.server 8123 --bind 127.0.0.1

echo.
echo ----------------------------------------------------------
echo   Server stopped.
echo   If it said "Address already in use", a server is ALREADY
echo   running -- just open the URL, no need to start again.
echo ----------------------------------------------------------
echo.
pause
