@echo off
chcp 65001 >nul
echo ================================================
echo УСТАНОВКА TELEGRAM MULTI-ACCOUNT SPAMMER
echo ================================================
echo.

REM Проверка Docker
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker не установлен!
    echo Установите Docker: https://docs.docker.com/get-docker/
    pause
    exit /b 1
)

docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose не установлен!
    echo Установите Docker Compose: https://docs.docker.com/compose/install/
    pause
    exit /b 1
)

echo ✅ Docker и Docker Compose установлены
echo.

REM Создание .env файла
if not exist "backend\.env" (
    echo 📝 Создание .env файла...
    copy backend\.env.example backend\.env
    
    echo.
    echo ⚠️  ВАЖНО: Отредактируйте backend\.env файл:
    echo    1. Измените SECRET_KEY
    echo    2. Измените ENCRYPTION_KEY
    echo    3. Укажите свои API_ID и API_HASH
    echo.
    echo Для генерации ключей запустите:
    echo    cd backend ^&^& python generate_keys.py
    echo.
    pause
) else (
    echo ✅ .env файл уже существует
)

REM Создание папки для сессий
if not exist "sessions" mkdir sessions
echo ✅ Создана папка для сессий

REM Запуск Docker Compose
echo.
echo 🚀 Запуск сервисов...
docker-compose up -d

REM Ожидание запуска PostgreSQL
echo.
echo ⏳ Ожидание запуска PostgreSQL...
timeout /t 10 /nobreak >nul

REM Инициализация базы данных
echo.
echo 📊 Инициализация базы данных...
docker-compose exec -T backend python init_db.py

echo.
echo ================================================
echo ✅ УСТАНОВКА ЗАВЕРШЕНА!
echo ================================================
echo.
echo Сервисы доступны по адресам:
echo   - Frontend: http://localhost:3000
echo   - Backend API: http://localhost:8000
echo   - API Docs: http://localhost:8000/docs
echo.
echo Учетные данные по умолчанию:
echo   - Логин: admin
echo   - Пароль: admin123
echo.
echo ⚠️  Смените пароль после первого входа!
echo.
echo Для просмотра логов:
echo   docker-compose logs -f
echo.
echo Для остановки:
echo   docker-compose down
echo.
pause
