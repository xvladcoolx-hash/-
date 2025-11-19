# Telegram Multi-Account Spammer Service

Современный веб-сервис для управления телеграм-рассылками с поддержкой множественных аккаунтов.

## Архитектура

- **Backend**: FastAPI (Python 3.10+)
- **Frontend**: React + Vite
- **Database**: PostgreSQL
- **Cache**: Redis
- **Queue**: Celery

## Быстрый старт

### Docker (рекомендуется)

```bash
docker-compose up -d
```

Сервис будет доступен:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Ручная установка

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python init_db.py
uvicorn main:app --reload

# Frontend
cd frontend
npm install
npm run dev
```

## Основные возможности

- ✅ Управление множественными Telegram аккаунтами
- ✅ Защита от FloodWait и PeerFlood
- ✅ Шаблоны сообщений с переменными
- ✅ Планировщик рассылок
- ✅ Детальная статистика и логи
- ✅ Парсер пользователей Telegram
- ✅ Черные/белые списки
- ✅ Роли и права доступа

## Документация

См. папку `docs/` для подробной документации.


## Структура проекта

```
telegram-spammer/
├── backend/                    # Backend приложение
│   ├── main.py                # Главный файл FastAPI
│   ├── config.py              # Конфигурация
│   ├── database.py            # Подключение к БД
│   ├── models.py              # Модели SQLAlchemy
│   ├── schemas.py             # Pydantic схемы
│   ├── auth.py                # Аутентификация
│   ├── security.py            # Безопасность
│   ├── telegram_service.py    # Telegram API
│   ├── tasks.py               # Celery задачи
│   ├── init_db.py             # Инициализация БД
│   ├── requirements.txt       # Python зависимости
│   ├── Dockerfile             # Docker образ
│   └── .env.example           # Пример конфигурации
├── frontend/                   # Frontend приложение
│   ├── src/
│   │   ├── api/               # API клиент
│   │   ├── components/        # Компоненты
│   │   ├── pages/             # Страницы
│   │   ├── store/             # Состояние
│   │   ├── App.jsx            # Главный компонент
│   │   └── main.jsx           # Точка входа
│   ├── package.json           # Node зависимости
│   ├── vite.config.js         # Конфигурация Vite
│   └── Dockerfile             # Docker образ
├── docs/                       # Документация
│   ├── INSTALLATION.md        # Инструкция по установке
│   ├── USER_GUIDE.md          # Руководство пользователя
│   ├── API.md                 # API документация
│   └── ARCHITECTURE.md        # Архитектура системы
├── examples/                   # Примеры файлов
│   ├── message_templates.txt  # Шаблоны сообщений
│   └── usernames.txt          # Список получателей
├── docker-compose.yml         # Docker Compose конфигурация
├── .gitignore                 # Git ignore
└── README.md                  # Этот файл
```

## Технологический стек

### Backend
- **FastAPI** - современный веб-фреймворк
- **SQLAlchemy** - ORM для работы с БД
- **PostgreSQL** - реляционная база данных
- **Redis** - кеш и брокер сообщений
- **Celery** - очередь задач
- **Telethon** - библиотека для Telegram API
- **JWT** - аутентификация

### Frontend
- **React 18** - UI библиотека
- **Vite** - быстрый сборщик
- **React Router** - маршрутизация
- **Zustand** - управление состоянием
- **Axios** - HTTP клиент

## Безопасность

- ✅ JWT аутентификация
- ✅ Хеширование паролей (bcrypt)
- ✅ Шифрование сессий (Fernet)
- ✅ CORS защита
- ✅ Валидация данных (Pydantic)
- ✅ SQL injection защита (ORM)
- ✅ Логирование всех действий

## Лимиты и ограничения

- Максимум 10 аккаунтов на пользователя
- Максимум 100 сообщений в час с одного аккаунта
- Минимальная задержка между сообщениями: 5 секунд
- Минимальная задержка между пользователями: 15 секунд

## Рекомендации

1. **Начинайте с малого**: тестируйте на 5-10 пользователях
2. **Увеличивайте постепенно**: не отправляйте сразу тысячи сообщений
3. **Используйте качественный контент**: избегайте спама
4. **Мониторьте статус**: регулярно проверяйте @SpamBot
5. **Ротация аккаунтов**: используйте несколько аккаунтов
6. **Персонализация**: используйте переменные в шаблонах

## Поддержка

- 📖 [Документация](docs/)
- 🐛 [Сообщить об ошибке](issues)
- 💬 [Обсуждения](discussions)

## Лицензия

MIT License

## Отказ от ответственности

Этот инструмент предназначен только для легальных целей. Пользователи несут полную ответственность за соблюдение правил Telegram и законодательства своей страны. Разработчики не несут ответственности за неправомерное использование.


---

## 🌐 Развертывание в интернете

### Быстрый старт с Railway.app (5 минут)

1. **Загрузите код на GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/ВАШ_USERNAME/spammer.git
   git push -u origin main
   ```

2. **Разверните на Railway**:
   - Зарегистрируйтесь на https://railway.app
   - Нажмите "Start a New Project" → "Deploy from GitHub repo"
   - Выберите ваш репозиторий
   - Railway автоматически развернет все сервисы

3. **Получите ваш URL**:
   - Frontend: `https://ваш-проект.up.railway.app`
   - Откройте на телефоне и добавьте на главный экран!

### Альтернативы:
- **Render.com** - используйте файл `render.yaml` для автоматического развертывания
- **Vercel** - только для frontend
- **Fly.io** - для полного контроля

📖 **Подробная инструкция**: см. файл `КАК_ВЫЛОЖИТЬ_В_ИНТЕРНЕТ.md`

### Бесплатные домены:
- Railway: `*.up.railway.app`
- Render: `*.onrender.com`
- Vercel: `*.vercel.app`
- Fly.io: `*.fly.dev`

### Для мобильного доступа:
После развертывания откройте сайт на телефоне и добавьте на главный экран:
- **iOS**: Safari → Поделиться → "На экран Домой"
- **Android**: Chrome → Меню → "Добавить на главный экран"

Приложение будет работать как нативное! 📱
