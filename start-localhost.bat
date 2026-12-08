@echo off
setlocal
cd /d "%~dp0"

echo Starting the development server for this computer only...
call npm.cmd run dev -- --host 127.0.0.1 --port 0 --bypass-lock

if errorlevel 1 (
  echo.
  echo Could not start the server. Make sure Node.js, npm, and project dependencies are installed.
  pause
)
