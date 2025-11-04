@echo off
echo ========================================
echo   PredictaGen - Backend Server Setup
echo ========================================
echo.

cd backend

echo Checking virtual environment...
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo ERROR: Failed to create virtual environment
        echo Try using: py -m venv venv
        pause
        exit /b 1
    )
)

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing/Updating dependencies...
pip install -r requirements.txt
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Starting Backend Server...
echo   Backend will run on: http://localhost:8000
echo   Press Ctrl+C to stop the server
echo ========================================
echo.

python main_simple.py

pause
