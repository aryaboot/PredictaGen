@echo off
echo ========================================
echo   PredictaGen - Frontend Server
echo ========================================
echo.

echo Checking if index.html exists...
if not exist "index.html" (
    echo ERROR: index.html not found!
    echo Make sure you're running this from the project root directory.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Starting Frontend Server...
echo   Frontend will run on: http://localhost:5173
echo   Press Ctrl+C to stop the server
echo ========================================
echo.
echo Open your browser and visit: http://localhost:5173/index.html
echo.

python -m http.server 5173

pause
