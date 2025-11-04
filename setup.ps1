# PredictaGen Complete Setup Script

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PredictaGen - Complete Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/4] Setting up Backend..." -ForegroundColor Yellow
Set-Location backend

# Create venv if it doesn't exist
if (-Not (Test-Path "venv")) {
    Write-Host "Creating Python virtual environment..."
    python -m venv venv
}

# Activate and install
& "venv\Scripts\Activate.ps1"
Write-Host "Installing backend dependencies..."
pip install -r requirements.txt --quiet

Set-Location ..
Write-Host "✓ Backend ready!" -ForegroundColor Green
Write-Host ""

Write-Host "[2/4] Setting up Frontend..." -ForegroundColor Yellow
Set-Location frontend

if (-Not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..."
    npm install
}

Set-Location ..
Write-Host "✓ Frontend ready!" -ForegroundColor Green
Write-Host ""

Write-Host "[3/4] Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; .\venv\Scripts\Activate.ps1; python main_simple.py"

Start-Sleep -Seconds 3

Write-Host "[4/4] Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm run dev"

Start-Sleep -Seconds 5
Write-Host ""
Write-Host "✓ Opening browser..." -ForegroundColor Green
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend: http://localhost:8000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

