@echo off
title 2D Preview Launcher
color 0A
echo.
echo ========================================
echo    🚴‍♂️ 2D PREVIEW QUICK LAUNCHER 🚴‍♂️
echo ========================================
echo.

REM Check if this is first run
if not exist "server\node_modules" (
    echo 🔧 First time setup detected...
    echo Installing backend dependencies...
    cd server
    call npm install
    cd ..
    echo ✅ Backend setup complete!
    echo.
)

if not exist "client\node_modules" (
    echo 🔧 Installing frontend dependencies...
    cd client
    call npm install --legacy-peer-deps
    cd ..
    echo ✅ Frontend setup complete!
    echo.
)

echo 🚀 Starting servers...
echo.

echo [1/2] Starting Backend Server (Port 5001)...
start "2D Preview Backend" cmd /k "title Backend Server && cd /d %~dp0server && npm start"

echo Waiting for backend to initialize...
timeout /t 3 /nobreak > nul

echo [2/2] Starting Frontend Server (Port 3000)...
start "2D Preview Frontend" cmd /k "title Frontend Server && cd /d %~dp0client && npm start"

echo.
echo ✅ Servers are starting up!
echo ✅ Backend: http://localhost:5001
echo ✅ Frontend: http://localhost:3000 (will open automatically)
echo.
echo 💡 TIP: Keep this window open to easily restart servers
echo 💡 TIP: Create a desktop shortcut to this file for quick access
echo.
echo Choose an option:
echo [1] Open 2D Preview in browser
echo [2] Check server status  
echo [3] Restart servers
echo [4] Exit
echo.

:menu
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" (
    echo Opening 2D Preview...
    start http://localhost:3000
    goto menu
)
if "%choice%"=="2" (
    echo Checking servers...
    curl -s http://localhost:5001/api/health > nul && echo ✅ Backend: Running || echo ❌ Backend: Not responding
    curl -s http://localhost:3000 > nul && echo ✅ Frontend: Running || echo ❌ Frontend: Not responding
    echo.
    goto menu
)
if "%choice%"=="3" (
    echo Restarting servers...
    taskkill /f /im node.exe > nul 2>&1
    timeout /t 2 /nobreak > nul
    goto :start_servers
)
if "%choice%"=="4" (
    echo Shutting down servers...
    taskkill /f /im node.exe > nul 2>&1
    exit
)

echo Invalid choice. Please try again.
goto menu

:start_servers
echo Starting servers...
start "2D Preview Backend" cmd /k "title Backend Server && cd /d %~dp0server && npm start"
timeout /t 3 /nobreak > nul
start "2D Preview Frontend" cmd /k "title Frontend Server && cd /d %~dp0client && npm start"
goto menu