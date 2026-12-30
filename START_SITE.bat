@echo off
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing dependencies first...
  call npm.cmd install
)
start "" http://127.0.0.1:4173
npx.cmd vite preview --port 4173 --host 127.0.0.1
