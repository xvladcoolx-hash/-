# API Документация

## Базовый URL

```
http://localhost:8000
```

## Аутентификация

Все запросы (кроме `/api/auth/login` и `/api/auth/register`) требуют JWT токен в заголовке:

```
Authorization: Bearer <token>
```

## Endpoints

### Аутентификация

#### POST /api/auth/register

Регистрация нового пользователя.

**Request:**
```json
{
  "username": "user1",
  "email": "user1@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "id": 1,
  "username": "user1",
  "email": "user1@example.com",
  "role": "user",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00"
}
```

#### POST /api/auth/login

Вход в систему.

**Request (form-data):**
```
username: admin
password: admin123
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### Пользователи

#### GET /api/users/me

Получение информации о текущем пользователе.

**Response:**
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@example.com",
  "role": "admin",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00"
}
```

### Аккаунты

#### GET /api/accounts

Получение списка Telegram аккаунтов.

**Response:**
```json
[
  {
    "id": 1,
    "phone": "+79991234567",
    "status": "active",
    "messages_sent_today": 25,
    "last_message_at": "2024-01-01T12:00:00",
    "created_at": "2024-01-01T00:00:00"
  }
]
```

#### POST /api/accounts

Добавление нового аккаунта.

**Request:**
```json
{
  "phone": "+79991234567",
  "api_id": 2040,
  "api_hash": "b18441a1ff607e10a989891a5462e627"
}
```

**Response:**
```json
{
  "id": 1,
  "phone": "+79991234567",
  "status": "active",
  "messages_sent_today": 0,
  "last_message_at": null,
  "created_at": "2024-01-01T00:00:00"
}
```

### Шаблоны

#### GET /api/templates

Получение списка шаблонов сообщений.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Приветствие",
    "content": "Привет, {username}! Как дела?",
    "variables": "username",
    "created_at": "2024-01-01T00:00:00"
  }
]
```

#### POST /api/templates

Создание нового шаблона.

**Request:**
```json
{
  "name": "Приветствие",
  "content": "Привет, {username}! Как дела?",
  "variables": "username"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "Приветствие",
  "content": "Привет, {username}! Как дела?",
  "variables": "username",
  "created_at": "2024-01-01T00:00:00"
}
```

### Кампании

#### GET /api/campaigns

Получение списка кампаний.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Тестовая рассылка",
    "status": "completed",
    "messages_sent": 50,
    "messages_failed": 5,
    "created_at": "2024-01-01T00:00:00",
    "started_at": "2024-01-01T10:00:00",
    "completed_at": "2024-01-01T11:00:00"
  }
]
```

#### POST /api/campaigns

Создание новой кампании.

**Request:**
```json
{
  "name": "Тестовая рассылка",
  "account_id": 1,
  "message_template_id": 1,
  "target_usernames": ["@user1", "@user2", "@user3"],
  "delay_between_messages": 5,
  "delay_between_users": 15,
  "scheduled_at": null
}
```

**Response:**
```json
{
  "id": 1,
  "name": "Тестовая рассылка",
  "status": "draft",
  "messages_sent": 0,
  "messages_failed": 0,
  "created_at": "2024-01-01T00:00:00",
  "started_at": null,
  "completed_at": null
}
```

## Коды ошибок

- `200` - Успешный запрос
- `201` - Ресурс создан
- `400` - Неверный запрос
- `401` - Не авторизован
- `403` - Доступ запрещен
- `404` - Ресурс не найден
- `500` - Внутренняя ошибка сервера

## Примеры использования

### cURL

```bash
# Вход
curl -X POST http://localhost:8000/api/auth/login \
  -F "username=admin" \
  -F "password=admin123"

# Получение аккаунтов
curl -X GET http://localhost:8000/api/accounts \
  -H "Authorization: Bearer <token>"

# Создание шаблона
curl -X POST http://localhost:8000/api/templates \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "content": "Hello!",
    "variables": null
  }'
```

### JavaScript (axios)

```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000'
})

// Вход
const login = async () => {
  const formData = new FormData()
  formData.append('username', 'admin')
  formData.append('password', 'admin123')
  
  const { data } = await api.post('/api/auth/login', formData)
  return data.access_token
}

// Получение аккаунтов
const getAccounts = async (token) => {
  const { data } = await api.get('/api/accounts', {
    headers: { Authorization: `Bearer ${token}` }
  })
  return data
}

// Создание кампании
const createCampaign = async (token, campaignData) => {
  const { data } = await api.post('/api/campaigns', campaignData, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return data
}
```

### Python (requests)

```python
import requests

BASE_URL = "http://localhost:8000"

# Вход
def login(username, password):
    response = requests.post(
        f"{BASE_URL}/api/auth/login",
        data={"username": username, "password": password}
    )
    return response.json()["access_token"]

# Получение аккаунтов
def get_accounts(token):
    response = requests.get(
        f"{BASE_URL}/api/accounts",
        headers={"Authorization": f"Bearer {token}"}
    )
    return response.json()

# Создание кампании
def create_campaign(token, campaign_data):
    response = requests.post(
        f"{BASE_URL}/api/campaigns",
        json=campaign_data,
        headers={"Authorization": f"Bearer {token}"}
    )
    return response.json()
```

## Swagger UI

Интерактивная документация API доступна по адресу:

```
http://localhost:8000/docs
```
