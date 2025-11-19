from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import timedelta
from typing import List

from database import get_db
from models import User, TelegramAccount, MessageTemplate, Campaign
from schemas import (
    UserCreate, UserResponse, Token, TelegramAccountCreate,
    TelegramAccountResponse, MessageTemplateCreate, MessageTemplateResponse,
    CampaignCreate, CampaignResponse
)
from security import verify_password, get_password_hash, create_access_token
from auth import get_current_active_user, require_admin
from config import get_settings

settings = get_settings()

app = FastAPI(
    title="Telegram Multi-Account Spammer API",
    description="API для управления телеграм-рассылками",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Telegram Spammer API v1.0", "docs": "/docs"}

@app.post("/api/auth/register", response_model=UserResponse)
async def register(user_data: UserCreate, db: AsyncSession = Depends(get_db)):
    """Регистрация нового пользователя"""
    result = await db.execute(select(User).where(User.username == user_data.username))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Пользователь уже существует")
    
    user = User(
        username=user_data.username,
        email=user_data.email,
        hashed_password=get_password_hash(user_data.password)
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user

@app.post("/api/auth/login", response_model=Token)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db)
):
    """Авторизация пользователя"""
    result = await db.execute(select(User).where(User.username == form_data.username))
    user = result.scalar_one_or_none()
    
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверные учетные данные"
        )
    
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/users/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_active_user)):
    """Получение информации о текущем пользователе"""
    return current_user

@app.get("/api/accounts", response_model=List[TelegramAccountResponse])
async def get_accounts(
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Получение списка аккаунтов"""
    result = await db.execute(
        select(TelegramAccount).where(TelegramAccount.user_id == current_user.id)
    )
    return result.scalars().all()

@app.post("/api/accounts", response_model=TelegramAccountResponse)
async def create_account(
    account_data: TelegramAccountCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Добавление нового Telegram аккаунта"""
    account = TelegramAccount(
        user_id=current_user.id,
        phone=account_data.phone,
        api_id=account_data.api_id,
        api_hash=account_data.api_hash
    )
    db.add(account)
    await db.commit()
    await db.refresh(account)
    return account

@app.get("/api/templates", response_model=List[MessageTemplateResponse])
async def get_templates(
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Получение шаблонов сообщений"""
    result = await db.execute(
        select(MessageTemplate).where(MessageTemplate.user_id == current_user.id)
    )
    return result.scalars().all()

@app.post("/api/templates", response_model=MessageTemplateResponse)
async def create_template(
    template_data: MessageTemplateCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Создание шаблона сообщения"""
    template = MessageTemplate(
        user_id=current_user.id,
        name=template_data.name,
        content=template_data.content,
        variables=template_data.variables
    )
    db.add(template)
    await db.commit()
    await db.refresh(template)
    return template

@app.get("/api/campaigns", response_model=List[CampaignResponse])
async def get_campaigns(
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Получение списка кампаний"""
    result = await db.execute(
        select(Campaign).where(Campaign.user_id == current_user.id)
    )
    return result.scalars().all()

@app.post("/api/campaigns", response_model=CampaignResponse)
async def create_campaign(
    campaign_data: CampaignCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Создание новой кампании"""
    campaign = Campaign(
        user_id=current_user.id,
        account_id=campaign_data.account_id,
        name=campaign_data.name,
        target_usernames=",".join(campaign_data.target_usernames),
        message_template_id=campaign_data.message_template_id,
        scheduled_at=campaign_data.scheduled_at,
        delay_between_messages=campaign_data.delay_between_messages,
        delay_between_users=campaign_data.delay_between_users
    )
    db.add(campaign)
    await db.commit()
    await db.refresh(campaign)
    return campaign

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
