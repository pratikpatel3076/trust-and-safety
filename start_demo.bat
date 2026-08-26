@echo off
title Sentinel Trust & Safety Platform - AI Build 2026
echo ========================================================
echo   SentinelGuard AI - Trust & Safety Multi-Agent Engine
echo   AI Build 2026 Hackathon Demo
echo ========================================================
echo.

echo [1/2] Starting FastAPI Backend on port 8000 (IN-CENTRAL-1)...
start "Sentinel Backend (FastAPI)" cmd /k "py -3.12 -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload"

timeout /t 2 /nobreak > nul

echo [2/2] Starting React Frontend on port 5173...
start "Sentinel Frontend (Vite)" cmd /k "npm run dev"

echo.
echo ========================================================
echo   All services launched!
echo   Frontend: http://localhost:5173
echo   Backend API: http://127.0.0.1:8000
echo   API Docs: http://127.0.0.1:8000/docs
echo ========================================================
echo.
pause
