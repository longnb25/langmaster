@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi dong LangMaster...
start "LangMaster Server" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
timeout /t 2 >nul
start "" "http://localhost:5500/"
