@echo off
echo ========================================
echo PredictaGen - Complete Setup & Run
echo ========================================
echo.

echo Step 1: Setting up backend...
cd backend

if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

if not exist .env (
    echo Creating .env file from example...
    copy env.example .env
    echo Please edit backend\.env with your database credentials!
)

cd ..

echo.
echo Step 2: Setting up frontend...
cd frontend

if not exist node_modules (
    echo Installing Node dependencies...
    call npm install
)

cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo IMPORTANT: Make sure you have:
echo 1. PostgreSQL database running
echo 2. Updated backend\.env with correct DATABASE_URL
echo.
echo To run the website:
echo 1. Open a terminal and run: start_backend.bat
echo 2. Open another terminal and run: start_frontend.bat
echo.
pause

