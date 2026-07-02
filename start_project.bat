@echo off
title Job Application Guard Launcher
cls
echo =======================================================================
echo          LAUNCHING JOB APPLICATION GUARD (REACT + FASTAPI)            
echo =======================================================================
echo.
echo 1. Launching FastAPI Machine Learning Server (Port 8000)...
start "FastAPI Backend" cmd /k "python main.py"
echo.
echo 2. Launching React.js Frontend Server (Port 5173)...
start "React.js Frontend" cmd /k "cd frontend && npm run dev"
echo.
echo =======================================================================
echo Both services are booting up in separate terminal windows.
echo  - Backend API: http://127.0.0.1:8000
echo  - Frontend Dashboard: http://localhost:5173
echo =======================================================================
echo.
echo Press any key to exit this launcher window.
pause > nul
