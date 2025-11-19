# Быстрый запуск проекта

## ✅ Что уже готово:
- Все файлы проекта созданы
- .env файл настроен
- Папка sessions создана

## 🚀 Запуск через Docker (рекомендуется)

### 1. Запустите Docker Desktop
Убедитесь, что Docker Desktop запущен на вашем компьютере.

### 2. Откройте PowerShell в папке проекта
```powershell
cd C:\Users\xvlad\OneDrive\Desktop\spammer
```

### 3. Запустите все сервисы
```powershell
docker-compose up -d
```

Это запустит:
- PostgreSQL (база данных)
- Redis (кеш)
- Backend (FastAPI)
- Celery Worker (обработка рассылок)
- Celery Beat (планировщик)
- Frontend (React)

### 4. Дождитесь запуска (1-2 минуты)
Проверьте статус:
```powershell
docker-compose ps
```

### 5. Инициализируйте базу данных
```powershell
docker-compose exec backend python init_db.py
```

### 6. Откройте приложение
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### 7. Войдите в систему
- Логин: `admin`
- Пароль: `admin123`

## 📱 Первые шаги после входа

1. **Добавьте Telegram аккаунт**
   - Перейдите в "Аккаунты"
   - Нажмите "Добавить аккаунт"
   - Введите телефон, API_ID, API_HASH
   - Получите на https://my.telegram.org

2. **Создайте шаблон сообщения**
   - Перейдите в "Шаблоны"
   - Нажмите "Создать шаблон"
   - Введите название и текст

3. **Запустите тестовую рассылку**
   - Перейдите в "Рассылки"
   - Нажмите "Создать рассылку"
   - Выберите аккаунт и шаблон
   - Добавьте 2-3 тестовых получателя

## 🛠️ Полезные команды

### Просмотр логов
```powershell
docker-compose logs -f
```

### Просмотр логов конкретного сервиса
```powershell
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Остановка всех сервисов
```powershell
docker-compose down
```

### Перезапуск
```powershell
docker-compose restart
```

### Полная очистка (удалит все данные!)
```powershell
docker-compose down -v
```

## ❌ Если что-то не работает

### Проблема: Docker не запускается
**Решение:** Запустите Docker Desktop

### Проблема: Порт уже занят
**Решение:** Измените порты в docker-compose.yml

### Проблема: База данных не инициализируется
**Решение:**
```powershell
docker-compose down
docker-compose up -d postgres
# Подождите 10 секунд
docker-compose up -d
docker-compose exec backend python init_db.py
```

### Проблема: Frontend не открывается
**Решение:**
```powershell
docker-compose logs frontend
# Проверьте ошибки
docker-compose restart frontend
```

## 📚 Дополнительная информация

- **Полная документация**: см. папку `docs/`
- **Примеры шаблонов**: `examples/message_templates.txt`
- **FAQ**: `docs/FAQ.md`
- **API документация**: http://localhost:8000/docs

## 🔐 Безопасность

⚠️ **Важно после первого запуска:**
1. Смените пароль администратора
2. Получите свои API_ID и API_HASH на https://my.telegram.org
3. Обновите их в настройках аккаунтов

## 💡 Совет

Начните с малого:
- Добавьте 1 аккаунт
- Создайте 1 шаблон
- Отправьте себе тестовое сообщение (@me)
- Постепенно увеличивайте объем

Удачи! 🚀
