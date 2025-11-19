# Архитектура системы

## Общая схема

```
┌─────────────┐
│   Browser   │
│  (React)    │
└──────┬──────┘
       │ HTTP/REST
       ▼
┌─────────────┐
│   Nginx     │ (опционально)
└──────┬──────┘
       │
       ▼
┌─────────────┐      ┌──────────────┐
│   FastAPI   │◄────►│  PostgreSQL  │
│   Backend   │      │   Database   │
└──────┬──────┘      └──────────────┘
       │
       │ Celery Tasks
       ▼
┌─────────────┐      ┌──────────────┐
│   Celery    │◄────►│    Redis     │
│   Worker    │      │    Broker    │
└──────┬──────┘      └──────────────┘
       │
       │ Telethon
       ▼
┌─────────────┐
│  Telegram   │
│     API     │
└─────────────┘
```

## Компоненты системы

### Frontend (React)

**Технологии:**
- React 18
- Vite (сборщик)
- React Router (маршрутизация)
- Zustand (управление состоянием)
- Axios (HTTP клиент)
- Lucide React (иконки)

**Структура:**
```
frontend/
├── src/
│   ├── api/          # API клиент
│   ├── components/   # Переиспользуемые компоненты
│   ├── pages/        # Страницы приложения
│   ├── store/        # Хранилища состояния
│   ├── App.jsx       # Главный компонент
│   └── main.jsx      # Точка входа
├── index.html
├── package.json
└── vite.config.js
```

**Основные страницы:**
- `/login` - Авторизация
- `/` - Главная панель (статистика)
- `/accounts` - Управление аккаунтами
- `/templates` - Шаблоны сообщений
- `/campaigns` - Рассылки

### Backend (FastAPI)

**Технологии:**
- FastAPI (веб-фреймворк)
- SQLAlchemy (ORM)
- Alembic (миграции)
- Pydantic (валидация)
- JWT (аутентификация)
- Telethon (Telegram API)

**Структура:**
```
backend/
├── main.py           # Главный файл приложения
├── config.py         # Конфигурация
├── database.py       # Подключение к БД
├── models.py         # Модели данных
├── schemas.py        # Pydantic схемы
├── auth.py           # Аутентификация
├── security.py       # Безопасность (хеширование, шифрование)
├── telegram_service.py  # Сервис работы с Telegram
├── tasks.py          # Celery задачи
└── init_db.py        # Инициализация БД
```

**API Endpoints:**
- `/api/auth/*` - Аутентификация
- `/api/users/*` - Пользователи
- `/api/accounts/*` - Telegram аккаунты
- `/api/templates/*` - Шаблоны
- `/api/campaigns/*` - Кампании

### База данных (PostgreSQL)

**Таблицы:**

1. **users** - Пользователи системы
   - id, username, email, hashed_password, role, is_active, created_at

2. **telegram_accounts** - Telegram аккаунты
   - id, user_id, phone, api_id, api_hash, session_string, status, flood_wait_until, messages_sent_today, last_message_at, created_at

3. **message_templates** - Шаблоны сообщений
   - id, user_id, name, content, variables, created_at

4. **campaigns** - Кампании рассылок
   - id, user_id, account_id, name, status, target_usernames, message_template_id, scheduled_at, started_at, completed_at, messages_sent, messages_failed, delay_between_messages, delay_between_users, created_at

5. **campaign_logs** - Логи рассылок
   - id, campaign_id, target_username, message, status, error_message, created_at

6. **blacklist** - Черный список
   - id, user_id, username, reason, created_at

**Связи:**
- User → TelegramAccount (1:N)
- User → MessageTemplate (1:N)
- User → Campaign (1:N)
- TelegramAccount → Campaign (1:N)
- Campaign → CampaignLog (1:N)

### Очереди задач (Celery + Redis)

**Задачи:**

1. **run_campaign** - Выполнение рассылки
   - Получение данных кампании
   - Отправка сообщений
   - Логирование результатов
   - Обработка ошибок

2. **check_scheduled_campaigns** - Проверка запланированных кампаний
   - Запускается каждую минуту
   - Находит кампании для запуска
   - Создает задачи run_campaign

**Расписание (Celery Beat):**
```python
{
    'check-scheduled-campaigns': {
        'task': 'tasks.check_scheduled_campaigns',
        'schedule': 60.0,  # каждую минуту
    }
}
```

### Telegram интеграция (Telethon)

**Основные функции:**

1. **Авторизация аккаунта**
   - Отправка кода
   - Ввод кода
   - 2FA (если включена)
   - Сохранение сессии

2. **Отправка сообщений**
   - Получение entity пользователя
   - Отправка сообщения
   - Обработка ошибок (FloodWait, PeerFlood и т.д.)

3. **Проверка спам-статуса**
   - Отправка /start в @SpamBot
   - Анализ ответа
   - Определение ограничений

## Безопасность

### Аутентификация

- JWT токены с истечением срока действия
- Хеширование паролей (bcrypt)
- OAuth2 схема

### Шифрование

- Шифрование session_string (Fernet)
- Шифрование API ключей
- Безопасное хранение паролей

### Защита от атак

- CORS настройки
- Rate limiting (планируется)
- Валидация входных данных (Pydantic)
- SQL injection защита (SQLAlchemy ORM)

### Логирование

- Все действия пользователей
- Ошибки отправки
- Изменения статусов
- Попытки входа

## Масштабирование

### Горизонтальное масштабирование

1. **Backend:**
   - Несколько инстансов FastAPI за Nginx
   - Load balancing

2. **Celery Workers:**
   - Несколько worker процессов
   - Распределение задач через Redis

3. **База данных:**
   - Read replicas для чтения
   - Master для записи

### Вертикальное масштабирование

- Увеличение ресурсов контейнеров
- Оптимизация запросов к БД
- Кеширование (Redis)

## Мониторинг

### Метрики

- Количество активных аккаунтов
- Количество отправленных сообщений
- Процент ошибок
- Время выполнения задач

### Логи

- Application logs (FastAPI)
- Worker logs (Celery)
- Database logs (PostgreSQL)
- System logs (Docker)

### Алерты

- Критические ошибки
- Блокировки аккаунтов
- Превышение лимитов
- Недоступность сервисов

## Резервное копирование

### База данных

```bash
# Создание бэкапа
docker-compose exec postgres pg_dump -U admin telegram_spammer > backup.sql

# Восстановление
docker-compose exec -T postgres psql -U admin telegram_spammer < backup.sql
```

### Сессии Telegram

```bash
# Копирование папки sessions
cp -r sessions/ sessions_backup/
```

### Конфигурация

```bash
# Копирование .env файлов
cp backend/.env backend/.env.backup
```

## Развертывание

### Development

```bash
docker-compose up
```

### Production

```bash
docker-compose -f docker-compose.prod.yml up -d
```

**Рекомендации для production:**
- Использовать Nginx как reverse proxy
- Настроить SSL/TLS (Let's Encrypt)
- Включить rate limiting
- Настроить мониторинг (Prometheus + Grafana)
- Автоматические бэкапы
- Логирование в централизованную систему
