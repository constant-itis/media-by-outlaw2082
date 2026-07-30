@echo off
setlocal
set "ELECTRON_RUN_AS_NODE="
cd /d "%~dp0"
call npm install
if errorlevel 1 exit /b %errorlevel%
call npm run build:portable
