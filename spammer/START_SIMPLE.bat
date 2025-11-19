@echo off
chcp 65001 >nul
echo ================================================
echo ПРОСТОЙ ЗАПУСК (БЕЗ DOCKER)
echo ================================================
echo.

echo 📋 Этот скрипт запустит только Backend и Frontend
echo ⚠️  Для полной функциональности нужны PostgreSQL и Redis
echo.
pause

echo.
echo 🔧 Проверка Python...
python --version
if errorlevel 1 (
    echo ❌ Python не установлен!
    echo Скачайте с https://www.python.org/downloads/
    pause
    exit /b 1
)

echo.
echo 🔧 Проверка Node.js...
node --version
if errorlevel 1 (
    echo ❌ Node.js не установлен!
    echo Скачайте с https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo ✅ Все проверки пройдены!
echo.

echo 📦 Установка зависимостей Backend...
cd backend
if not exist "venv" (
    python -m venv venv
)
call venv\Scripts\activate
pip install -q -r requirements.txt

echo.
echo 📦 Установка зависимостей Frontend...
cd ..\frontend
if not exist "node_modules" (
    npm install
)

echo.
echo ================================================
echo ✅ УСТАНОВКА ЗАВЕРШЕНА!
echo ================================================
echo.
echo Теперь откройте 2 окна PowerShell:
echo.
echo 📌 Окно 1 - Backend:
echo    cd backend
echo    .\venv\Scripts\activate
echo    uvicorn main:app --reload
echo.
echo 📌 Окно 2 - Frontend:
echo    cd frontend
echo    npm run dev
echo.
echo После запуска откройте: http://localhost:3000
echo.
pause
