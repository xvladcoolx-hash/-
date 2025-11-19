# Запуск без Docker (ручная установка)

## Требования

- Python 3.10 или выше
- Node.js 18 или выше
- PostgreSQL 15
- Redis

## Шаг 1: Установка PostgreSQL

### Windows:
1. Скачайте с https://www.postgresql.org/download/windows/
2. Установите с параметрами:
   - Порт: 5432
   - Пароль: secure_password_123
3. Создайте базу данных:
```sql
CREATE DATABASE telegram_spammer;
CREATE USER admin WITH PASSWORD 'secure_password_123';
GRANT ALL PRIVILEGES ON DATABASE telegram_spammer TO admin;
```

## Шаг 2: Установка Redis

### Windows:
1. Скачайте с https://github.com/microsoftarchive/redis/releases
2. Установите и запустите Redis сервер

## Шаг 3: Backend

### 3.1 Установка зависимостей
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 3.2 Инициализация базы данных
```powershell
python init_db.py
```

### 3.3 Запуск Backend
```powershell
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Оставьте это окно открытым!

## Шаг 4: Celery Worker (новое окно PowerShell)

```powershell
cd backend
.\venv\Scripts\activate
celery -A tasks.celery_app worker --loglevel=info --pool=solo
```

Оставьте это окно открытым!

## Шаг 5: Celery Beat (новое окно PowerShell)

```powershell
cd backend
.\venv\Scripts\activate
celery -A tasks.celery_app beat --loglevel=info
```

Оставьте это окно открытым!

## Шаг 6: Frontend (новое окно PowerShell)

### 6.1 Установка зависимостей
```powershell
cd frontend
npm install
```

### 6.2 Запуск Frontend
```powershell
npm run dev
```

## Шаг 7: Откройте приложение

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

Логин: admin
Пароль: admin123

## Упрощенный вариант (только Backend + Frontend)

Если не нужны фоновые задачи, можно запустить только:

### Окно 1: Backend
```powershell
cd backend
.\venv\Scripts\activate
uvicorn main:app --reload
```

### Окно 2: Frontend
```powershell
cd frontend
npm run dev
```

⚠️ **Внимание:** Без Celery рассылки будут выполняться синхронно (медленнее).

## Проверка установки

### PostgreSQL
```powershell
psql -U admin -d telegram_spammer
```

### Redis
```powershell
redis-cli ping
# Должно вернуть: PONG
```

### Python
```powershell
python --version
# Должно быть 3.10+
```

### Node.js
```powershell
node --version
# Должно быть 18+
```

## Устранение проблем

### Ошибка подключения к PostgreSQL
Проверьте что PostgreSQL запущен:
```powershell
Get-Service postgresql*
```

### Ошибка подключения к Redis
Запустите Redis:
```powershell
redis-server
```

### Ошибка импорта модулей Python
Переустановите зависимости:
```powershell
pip install --upgrade -r requirements.txt
```

### Ошибка npm
Очистите кеш:
```powershell
npm cache clean --force
rm -r node_modules
npm install
```
