@echo off
echo ========================================
echo PredictaGen - Starting Complete Setup
echo ========================================
echo.

echo [1/4] Setting up Backend...
cd backend

REM Create virtual environment if it doesn't exist
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install Python dependencies
echo Installing Python dependencies...
pip install -r requirements.txt --quiet

cd ..
echo Backend setup complete!
echo.

echo [2/4] Setting up Frontend...
cd frontend

REM Check if node_modules exists
if not exist node_modules (
    echo Installing Node dependencies...
    call npm install
) else (
    echo Node modules already installed.
)

cd ..
echo Frontend setup complete!
echo.

echo [3/4] Starting Backend Server...
start "PredictaGen Backend" cmd /k "cd /d %~dp0backend && venv\Scripts\activate && python main_simple.py"
echo Backend starting in new window...
echo.

REM Wait a moment for backend to start
timeout /t 3 /nobreak > nul

echo [4/4] Starting Frontend Server...
start "PredictaGen Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"
echo Frontend starting in new window...
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo The website should open automatically in your browser.
echo If not, visit: http://localhost:5173
echo.
echo Backend API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo To stop the servers, close the command windows.
echo.
pause

