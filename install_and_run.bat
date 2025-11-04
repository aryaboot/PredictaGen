@echo off
color 0A
echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   PREDICTAGEN - INSTALL AND RUN         ║
echo  ╚══════════════════════════════════════════╝
echo.
echo  This will:
echo  ✓ Install all dependencies
echo  ✓ Start backend server
echo  ✓ Start frontend server
echo  ✓ Open website in browser
echo.

pause

echo [INSTALLING BACKEND DEPENDENCIES...]
cd backend
if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
pip install -r requirements.txt >nul 2>&1
cd ..
echo ✓ Backend dependencies installed
echo.

echo [INSTALLING FRONTEND DEPENDENCIES...]
cd frontend
call npm install
cd ..
echo ✓ Frontend dependencies installed
echo.

echo [STARTING SERVERS...]
echo.
echo Backend will start on: http://localhost:8000
echo Frontend will start on: http://localhost:5173
echo.
echo Close this window to stop everything.
echo.

REM Start backend in background
start /B "Backend" cmd /c "cd /d %~dp0backend && venv\Scripts\activate && python main_simple.py"

REM Wait for backend to start
timeout /t 5 /nobreak > nul

REM Start frontend in background
start /B "Frontend" cmd /c "cd /d %~dp0frontend && npm run dev"

REM Wait a bit then open browser
timeout /t 8 /nobreak > nul
start http://localhost:5173

echo.
echo ✓ Website should now be open in your browser!
echo ✓ If not, visit: http://localhost:5173
echo.

REM Keep window open
pause

