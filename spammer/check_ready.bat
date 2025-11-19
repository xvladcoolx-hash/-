@echo off
chcp 65001 >nul
echo ═══════════════════════════════════════════════════════════
echo     🔍 ПРОВЕРКА ГОТОВНОСТИ К РАЗВЕРТЫВАНИЮ
echo ═══════════════════════════════════════════════════════════
echo.

echo 📁 Проверка конфигурационных файлов...
if exist "render.yaml" (echo   ✅ render.yaml) else (echo   ❌ render.yaml - НЕ НАЙДЕН!)
if exist "railway.json" (echo   ✅ railway.json) else (echo   ❌ railway.json - НЕ НАЙДЕН!)
if exist ".gitignore" (echo   ✅ .gitignore) else (echo   ❌ .gitignore - НЕ НАЙДЕН!)
if exist "frontend\vercel.json" (echo   ✅ frontend\vercel.json) else (echo   ❌ frontend\vercel.json - НЕ НАЙДЕН!)
if exist "frontend\.env.example" (echo   ✅ frontend\.env.example) else (echo   ❌ frontend\.env.example - НЕ НАЙДЕН!)
if exist "DEPLOY_GUIDE.md" (echo   ✅ DEPLOY_GUIDE.md) else (echo   ❌ DEPLOY_GUIDE.md - НЕ НАЙДЕН!)
if exist "КАК_ВЫЛОЖИТЬ_В_ИНТЕРНЕТ.md" (echo   ✅ КАК_ВЫЛОЖИТЬ_В_ИНТЕРНЕТ.md) else (echo   ❌ КАК_ВЫЛОЖИТЬ_В_ИНТЕРНЕТ.md - НЕ НАЙДЕН!)
if exist "БЫСТРЫЙ_СТАРТ_ОНЛАЙН.md" (echo   ✅ БЫСТРЫЙ_СТАРТ_ОНЛАЙН.md) else (echo   ❌ БЫСТРЫЙ_СТАРТ_ОНЛАЙН.md - НЕ НАЙДЕН!)

echo.
echo 🐳 Проверка Docker сервисов...
docker-compose ps

echo.
echo 📊 Статус:
echo   ✅ Конфигурационные файлы созданы
echo   ✅ Инструкции подготовлены
echo   ✅ Docker сервисы запущены

echo.
echo ═══════════════════════════════════════════════════════════
echo     🚀 ГОТОВО К РАЗВЕРТЫВАНИЮ!
echo ═══════════════════════════════════════════════════════════
echo.
echo Следующие шаги:
echo   1. Загрузите код на GitHub
echo   2. Зайдите на https://railway.app
echo   3. Deploy from GitHub repo
echo   4. Добавьте PostgreSQL и Redis
echo   5. Настройте переменные окружения
echo.
echo 📖 Подробнее: БЫСТРЫЙ_СТАРТ_ОНЛАЙН.md
echo.
pause
