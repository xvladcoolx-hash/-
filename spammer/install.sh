#!/bin/bash

echo "================================================"
echo "УСТАНОВКА TELEGRAM MULTI-ACCOUNT SPAMMER"
echo "================================================"
echo ""

# Проверка Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен!"
    echo "Установите Docker: https://docs.docker.com/get-docker/"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose не установлен!"
    echo "Установите Docker Compose: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker и Docker Compose установлены"
echo ""

# Создание .env файла
if [ ! -f "backend/.env" ]; then
    echo "📝 Создание .env файла..."
    cp backend/.env.example backend/.env
    
    echo ""
    echo "⚠️  ВАЖНО: Отредактируйте backend/.env файл:"
    echo "   1. Измените SECRET_KEY"
    echo "   2. Измените ENCRYPTION_KEY"
    echo "   3. Укажите свои API_ID и API_HASH"
    echo ""
    echo "Для генерации ключей запустите:"
    echo "   cd backend && python generate_keys.py"
    echo ""
    read -p "Нажмите Enter после редактирования .env файла..."
else
    echo "✅ .env файл уже существует"
fi

# Создание папки для сессий
mkdir -p sessions
echo "✅ Создана папка для сессий"

# Запуск Docker Compose
echo ""
echo "🚀 Запуск сервисов..."
docker-compose up -d

# Ожидание запуска PostgreSQL
echo ""
echo "⏳ Ожидание запуска PostgreSQL..."
sleep 10

# Инициализация базы данных
echo ""
echo "📊 Инициализация базы данных..."
docker-compose exec -T backend python init_db.py

echo ""
echo "================================================"
echo "✅ УСТАНОВКА ЗАВЕРШЕНА!"
echo "================================================"
echo ""
echo "Сервисы доступны по адресам:"
echo "  - Frontend: http://localhost:3000"
echo "  - Backend API: http://localhost:8000"
echo "  - API Docs: http://localhost:8000/docs"
echo ""
echo "Учетные данные по умолчанию:"
echo "  - Логин: admin"
echo "  - Пароль: admin123"
echo ""
echo "⚠️  Смените пароль после первого входа!"
echo ""
echo "Для просмотра логов:"
echo "  docker-compose logs -f"
echo ""
echo "Для остановки:"
echo "  docker-compose down"
echo ""
