# Безопасность

## Общие рекомендации

### 1. Защита учетных данных

**Обязательно измените:**
- Пароль администратора (по умолчанию: admin123)
- SECRET_KEY в .env файле
- ENCRYPTION_KEY в .env файле
- Пароль PostgreSQL в docker-compose.yml

**Генерация безопасных ключей:**
```bash
cd backend
python generate_keys.py
```

### 2. Telegram API ключи

**Получение API ключей:**
1. Перейдите на https://my.telegram.org
2. Войдите с номером телефона
3. Создайте новое приложение в "API development tools"
4. Скопируйте `api_id` и `api_hash`

**Важно:**
- Не публикуйте API ключи в открытом доступе
- Используйте разные ключи для разных проектов
- Храните ключи в .env файле (не коммитьте в git)

### 3. Шифрование данных

**Что шифруется:**
- Session strings Telegram аккаунтов
- API ключи
- Чувствительные данные пользователей

**Алгоритм:** Fernet (симметричное шифрование)

**Пример использования:**
```python
from security import encrypt_data, decrypt_data

# Шифрование
encrypted = encrypt_data("sensitive_data")

# Расшифровка
decrypted = decrypt_data(encrypted)
```

### 4. Аутентификация

**JWT токены:**
- Срок действия: 24 часа (настраивается)
- Алгоритм: HS256
- Автоматическое обновление при истечении

**Защита паролей:**
- Хеширование: bcrypt
- Соль: автоматически генерируется
- Никогда не храним пароли в открытом виде

### 5. CORS настройки

**По умолчанию:** разрешены все источники (для разработки)

**Для production измените в main.py:**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # Только ваш домен
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)
```

### 6. Rate Limiting

**Рекомендуется добавить:**
```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.get("/api/accounts")
@limiter.limit("10/minute")
async def get_accounts():
    ...
```

### 7. SQL Injection защита

**Используем SQLAlchemy ORM:**
- Автоматическая параметризация запросов
- Защита от SQL injection
- Валидация типов данных

**Никогда не делайте:**
```python
# ❌ ПЛОХО
query = f"SELECT * FROM users WHERE username = '{username}'"

# ✅ ХОРОШО
query = select(User).where(User.username == username)
```

### 8. Валидация входных данных

**Используем Pydantic:**
```python
class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(min_length=8)
```

### 9. Логирование

**Что логируется:**
- Все действия пользователей
- Попытки входа (успешные и неудачные)
- Ошибки отправки сообщений
- Изменения статусов аккаунтов
- Критические ошибки системы

**Настройка логирования:**
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)
```

### 10. Резервное копирование

**База данных:**
```bash
# Создание бэкапа
docker-compose exec postgres pg_dump -U admin telegram_spammer > backup_$(date +%Y%m%d).sql

# Восстановление
docker-compose exec -T postgres psql -U admin telegram_spammer < backup_20240101.sql
```

**Сессии Telegram:**
```bash
# Копирование
tar -czf sessions_backup_$(date +%Y%m%d).tar.gz sessions/

# Восстановление
tar -xzf sessions_backup_20240101.tar.gz
```

**Автоматическое резервное копирование (cron):**
```bash
# Добавьте в crontab
0 2 * * * /path/to/backup.sh
```

### 11. Мониторинг безопасности

**Проверяйте регулярно:**
- Логи на подозрительную активность
- Количество неудачных попыток входа
- Необычные паттерны использования
- Статус Telegram аккаунтов

**Алерты:**
- Множественные неудачные попытки входа
- Блокировка Telegram аккаунта
- Критические ошибки системы
- Превышение лимитов

### 12. Обновления

**Регулярно обновляйте:**
- Python пакеты: `pip install --upgrade -r requirements.txt`
- Node пакеты: `npm update`
- Docker образы: `docker-compose pull`
- Операционную систему

**Проверка уязвимостей:**
```bash
# Python
pip install safety
safety check

# Node
npm audit
npm audit fix
```

### 13. Firewall

**Рекомендуемые правила:**
```bash
# Разрешить только необходимые порты
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw enable
```

**Для Docker:**
```bash
# Ограничить доступ к портам только с localhost
# В docker-compose.yml:
ports:
  - "127.0.0.1:5432:5432"  # PostgreSQL
  - "127.0.0.1:6379:6379"  # Redis
```

### 14. SSL/TLS

**Для production используйте HTTPS:**

**С Let's Encrypt:**
```bash
# Установка certbot
apt-get install certbot python3-certbot-nginx

# Получение сертификата
certbot --nginx -d yourdomain.com
```

**Nginx конфигурация:**
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:8000;
    }
}
```

### 15. Telegram безопасность

**Рекомендации:**
- Используйте отдельные аккаунты для рассылок
- Не используйте личные аккаунты
- Соблюдайте лимиты Telegram
- Регулярно проверяйте @SpamBot
- Не отправляйте спам
- Получайте согласие получателей

**Лимиты Telegram:**
- Максимум 50 сообщений в час (новые аккаунты)
- Максимум 200 сообщений в час (старые аккаунты)
- Задержка минимум 5 секунд между сообщениями
- Задержка минимум 15 секунд между пользователями

### 16. Compliance

**GDPR (если работаете с EU):**
- Получайте согласие на обработку данных
- Предоставляйте возможность удаления данных
- Шифруйте персональные данные
- Ведите логи обработки данных

**Telegram ToS:**
- Не отправляйте спам
- Не нарушайте правила Telegram
- Уважайте приватность пользователей

## Чеклист безопасности

- [ ] Изменен пароль администратора
- [ ] Сгенерированы новые SECRET_KEY и ENCRYPTION_KEY
- [ ] Настроены собственные API_ID и API_HASH
- [ ] Изменен пароль PostgreSQL
- [ ] Настроен CORS для production
- [ ] Добавлен rate limiting
- [ ] Настроено логирование
- [ ] Настроено резервное копирование
- [ ] Установлен firewall
- [ ] Настроен SSL/TLS (для production)
- [ ] Проверены уязвимости зависимостей
- [ ] Настроен мониторинг

## Сообщение об уязвимостях

Если вы обнаружили уязвимость, пожалуйста:
1. Не публикуйте информацию публично
2. Сообщите разработчикам напрямую
3. Дайте время на исправление (обычно 90 дней)
