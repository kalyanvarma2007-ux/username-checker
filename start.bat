@echo off
echo Starting Username Availability Checker...
echo.

echo Installing dependencies...
call npm run install-all
if %errorlevel% neq 0 (
    echo Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Starting backend server...
start "Backend Server" cmd /c "cd backend && npm start"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo.
echo Starting frontend...
start "Frontend" cmd /c "npm run dev-client"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to stop all servers...
pause > nul

echo Stopping servers...
taskkill /f /im node.exe > nul 2>&1
echo All servers stopped.
pause