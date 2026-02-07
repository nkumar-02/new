#!/usr/bin/env pwsh

# Iswarya Hospital - Quick Setup Script for PowerShell

Write-Host ""
Write-Host "========================================"
Write-Host "  Iswarya Hospital - Setup Script"
Write-Host "========================================"
Write-Host ""

# Check if Node is installed
try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "[✓] Node.js found: $nodeVersion"
    Write-Host "[✓] npm found: $npmVersion"
} catch {
    Write-Host "[✗] ERROR: Node.js is not installed!"
    Write-Host "Please download from: https://nodejs.org/"
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "[1/5] Cleaning up node_modules..."
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
}
if (Test-Path "package-lock.json") {
    Remove-Item "package-lock.json" -ErrorAction SilentlyContinue
}
Write-Host "[✓] Done!"
Write-Host ""

Write-Host "[2/5] Clearing npm cache..."
npm cache clean --force *>$null
Write-Host "[✓] Done!"
Write-Host ""

Write-Host "[3/5] Installing dependencies (this may take 2-5 minutes)..."
Write-Host "Please wait..."
Write-Host ""

npm install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[!] WARNING: npm install had issues"
    Write-Host "Trying alternative install method..."
    npm install --no-optional --legacy-peer-deps
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "[✗] ERROR: npm install failed"
        Write-Host "Please ensure:"
        Write-Host "  1. Node.js is properly installed"
        Write-Host "  2. You have internet connectivity"
        Write-Host "  3. No antivirus is blocking npm"
        Write-Host ""
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host ""
Write-Host "[✓] Installation completed!"
Write-Host ""
Write-Host "========================================"
Write-Host "  Next Steps:"
Write-Host "========================================"
Write-Host ""
Write-Host "1. Start MongoDB:"
Write-Host "   mongod"
Write-Host ""
Write-Host "2. In another terminal, seed the database:"
Write-Host "   npm run seed"
Write-Host ""
Write-Host "3. Start the development server:"
Write-Host "   npm run start:dev"
Write-Host ""
Write-Host "4. Open browser:"
Write-Host "   http://localhost:3000"
Write-Host ""
Write-Host "========================================"
Write-Host ""
Read-Host "Press Enter to close"
