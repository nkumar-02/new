@echo off
REM Iswarya Hospital - Quick Setup Script for Windows

echo.
echo ========================================
echo  Iswarya Hospital - Setup Script
echo ========================================
echo.

REM Check if Node is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [1/5] Checking Node.js version...
node --version
npm --version
echo.

echo [2/5] Cleaning up node_modules...
rmdir /s /q node_modules >nul 2>&1
del package-lock.json >nul 2>&1
echo Done!
echo.

echo [3/5] Clearing npm cache...
call npm cache clean --force >nul 2>&1
echo Done!
echo.

echo [4/5] Installing dependencies (this may take 2-5 minutes)...
echo Please wait...
echo.
call npm install --legacy-peer-deps

if errorlevel 1 (
    echo.
    echo WARNING: npm install had issues
    echo Trying alternative install method...
    call npm install --no-optional --legacy-peer-deps
    
    if errorlevel 1 (
        echo.
        echo ERROR: npm install failed
        echo Please ensure:
        echo   1. Node.js is properly installed
        echo   2. You have internet connectivity
        echo   3. No antivirus is blocking npm
        echo.
        pause
        exit /b 1
    )
)

echo.
echo [5/5] Installation completed!
echo.
echo ========================================
echo  Next Steps:
echo ========================================
echo.
echo 1. Start MongoDB:
echo    mongod
echo.
echo 2. In another terminal, seed the database:
echo    npm run seed
echo.
echo 3. Start the development server:
echo    npm run start:dev
echo.
echo 4. Open browser:
echo    http://localhost:3000
echo.
echo ========================================
echo.
pause
