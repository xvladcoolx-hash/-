# Руководство по развертыванию на Render.com

## Подготовка

1. Зарегистрируйтесь на https://render.com
2. Подключите ваш GitHub репозиторий (нужно загрузить код на GitHub)

## Шаг 1: Создание PostgreSQL базы данных

1. В Render Dashboard нажмите "New +" → "PostgreSQL"
2. Заполните:
   - Name: `spammer-db`
   - Database: `spammer`
   - User: `spammer`
   - Region: выберите ближайший
3. Выберите Free план
4. Нажмите "Create Database"
5. Сохраните "Internal Database URL" - он понадобится

## Шаг 2: Создание Redis

1. Нажмите "New +" → "Redis"
2. Name: `spammer-redis`
3. Region: тот же что и база
4. Free план
5. "Create Redis"
6. Сохраните "Internal Redis URL"

## Шаг 3: Развертывание Backend

1. "New +" → "Web Service"
2. Подключите GitHub репозиторий
3. Настройки:
   - Name: `spammer-backend`
   - Region: тот же
   - Root Directory: `backend`
   - Runtime: `Docker`
   - Instance Type: Free
4. Environment Variables (добавьте):
   ```
   DATABASE_URL=<Internal Database URL из шага 1>
   REDIS_URL=<Internal Redis URL из шага 2>
   SECRET_KEY=<сгенерируйте случайную строку>
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```
5. "Create Web Service"

## Шаг 4: Развертывание Frontend

1. "New +" → "Static Site"
2. Подключите тот же репозиторий
3. Настройки:
   - Name: `spammer-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. Environment Variables:
   ```
   VITE_API_URL=https://spammer-backend.onrender.com
   ```
5. "Create Static Site"

## Шаг 5: Celery Workers

1. "New +" → "Background Worker"
2. Name: `spammer-celery-worker`
3. Root Directory: `backend`
4. Runtime: `Docker`
5. Start Command: `celery -A tasks.celery worker --loglevel=info`
6. Те же Environment Variables что и backend
7. "Create Background Worker"

8. Повторите для Celery Beat:
   - Name: `spammer-celery-beat`
   - Start Command: `celery -A tasks.celery beat --loglevel=info`

## Ваши URL

После развертывания:
- Frontend: `https://spammer-frontend.onrender.com`
- Backend API: `https://spammer-backend.onrender.com`

## Важно!

⚠️ Бесплатный план Render:
- Сервисы "засыпают" после 15 минут неактивности
- Первый запрос может занять 30-60 секунд
- 750 часов в месяц бесплатно

---

# Альтернатива: Railway.app

Railway также предоставляет бесплатный хостинг ($5 кредитов в месяц):

1. Зарегистрируйтесь на https://railway.app
2. "New Project" → "Deploy from GitHub repo"
3. Railway автоматически определит Docker и развернет все сервисы
4. Добавьте PostgreSQL и Redis из Marketplace
5. Настройте переменные окружения
6. Получите домен: `*.up.railway.app`

---

# Альтернатива: Fly.io

Fly.io предоставляет бесплатный план с доменом `*.fly.dev`:

1. Установите Fly CLI: https://fly.io/docs/hands-on/install-flyctl/
2. Зарегистрируйтесь: `fly auth signup`
3. В корне проекта создайте `fly.toml` (см. ниже)
4. Разверните: `fly deploy`

---

# Для мобильного доступа

После развертывания на любой из платформ:
1. Откройте браузер на телефоне
2. Перейдите по URL вашего frontend (например, `https://spammer-frontend.onrender.com`)
3. Добавьте сайт на главный экран для удобства:
   - iOS: Safari → Поделиться → "На экран Домой"
   - Android: Chrome → Меню → "Добавить на главный экран"

Приложение будет работать как PWA (Progressive Web App) на телефоне!
