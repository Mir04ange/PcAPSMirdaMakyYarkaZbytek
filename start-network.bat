@echo off
setlocal
cd /d "%~dp0"

echo Starting the development server for devices on your local network...
echo Vite will display the network URL when the server is ready.
call npm.cmd run dev -- --host 0.0.0.0 --port 0 --bypass-lock

if errorlevel 1 (
  echo.
  echo Could not start the server. Make sure Node.js, npm, and project dependencies are installed.
  pause
)
