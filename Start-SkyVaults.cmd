@echo off
cd /d "%~dp0"
if not exist node_modules\vite (call npm.cmd install || exit /b 1)
call npm.cmd run build || exit /b 1
call npm.cmd run preview -- --open
