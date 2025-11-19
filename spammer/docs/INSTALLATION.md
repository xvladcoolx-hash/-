# Инструкция по установке

## Требования

- Docker и Docker Compose (рекомендуется)
- Python 3.10+ (для ручной установки)
- Node.js 18+ (для ручной установки)
- PostgreSQL 15+ (для ручной установки)
- Redis (для ручной установки)

## Установка через Docker (рекомендуется)

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd telegram-spammer
```

### 2. Настройка переменных окружения

```bash
cd backend
cp .env.example .env
```

Отредактируйте `.env` файл:
- Измените `SECRET_KEY` на случайную строку (минимум 32 символа)
- Измените `ENCRYPTION_KEY` на 32-байтовый ключ (можно сгенерировать: `python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"`)
- Укажите свои `DEFAULT_API_ID` и `DEFAULT_API_HASH` (получить на https://my.telegram.org)

### 3. Запуск сервисов

```bash
cd ..
docker-compose up -d
```

### 4. Инициализация базы данных

```bash
docker-compose exec backend python init_db.py
```

### 5. Доступ к приложению

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

Учетные данные по умолчанию:
- Логин: `admin`
- Пароль: `admin123`

## Ручная установка

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Отредактируйте .env
python init_db.py
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Celery Worker

```bash
cd backend
celery -A tasks.celery_app worker --loglevel=info
```

### Celery Beat

```bash
cd backend
celery -A tasks.celery_app beat --loglevel=info
```

## Проверка установки

1. Откройте http://localhost:3000
2. Войдите с учетными данными admin/admin123
3. Добавьте Telegram аккаунт
4. Создайте шаблон сообщения
5. Запустите тестовую рассылку

## Устранение неполадок

### Ошибка подключения к базе данных

Убедитесь, что PostgreSQL запущен и доступен:
```bash
docker-compose ps
```

### Ошибка подключения к Redis

Проверьте статус Redis:
```bash
docker-compose logs redis
```

### Ошибки Telegram API

- Проверьте правильность API_ID и API_HASH
- Убедитесь, что номер телефона введен в международном формате (+7...)
- Проверьте, что аккаунт не заблокирован

## Обновление

```bash
git pull
docker-compose down
docker-compose build
docker-compose up -d
```
