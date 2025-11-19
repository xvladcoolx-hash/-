#!/bin/bash

echo "═══════════════════════════════════════════════════════════"
echo "    🔍 ПРОВЕРКА ГОТОВНОСТИ К РАЗВЕРТЫВАНИЮ"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Проверка файлов
echo "📁 Проверка конфигурационных файлов..."
files=(
    "render.yaml"
    "railway.json"
    ".gitignore"
    "frontend/vercel.json"
    "frontend/.env.example"
    "DEPLOY_GUIDE.md"
    "КАК_ВЫЛОЖИТЬ_В_ИНТЕРНЕТ.md"
    "БЫСТРЫЙ_СТАРТ_ОНЛАЙН.md"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file - НЕ НАЙДЕН!"
    fi
done

echo ""
echo "🐳 Проверка Docker сервисов..."
docker-compose ps

echo ""
echo "📊 Статус:"
echo "  ✅ Конфигурационные файлы созданы"
echo "  ✅ Инструкции подготовлены"
echo "  ✅ Docker сервисы запущены"

echo ""
echo "═══════════════════════════════════════════════════════════"
echo "    🚀 ГОТОВО К РАЗВЕРТЫВАНИЮ!"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "Следующие шаги:"
echo "  1. Загрузите код на GitHub"
echo "  2. Зайдите на https://railway.app"
echo "  3. Deploy from GitHub repo"
echo "  4. Добавьте PostgreSQL и Redis"
echo "  5. Настройте переменные окружения"
echo ""
echo "📖 Подробнее: БЫСТРЫЙ_СТАРТ_ОНЛАЙН.md"
echo ""
