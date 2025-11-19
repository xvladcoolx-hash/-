from celery import Celery
from config import get_settings
import asyncio
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from sqlalchemy import select
from models import Campaign, TelegramAccount, MessageTemplate, CampaignLog, CampaignStatus
from telegram_service import telegram_service
from datetime import datetime

settings = get_settings()

celery_app = Celery(
    "tasks",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

celery_app.conf.update(
    task_serializer='json',
    accept_content=['json'],
    result_serializer='json',
    timezone='UTC',
    enable_utc=True,
)

DATABASE_URL = settings.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
engine = create_async_engine(DATABASE_URL)
async_session_maker = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

@celery_app.task
def run_campaign(campaign_id: int):
    """Запуск кампании рассылки"""
    asyncio.run(execute_campaign(campaign_id))

async def execute_campaign(campaign_id: int):
    """Выполнение кампании"""
    async with async_session_maker() as db:
        result = await db.execute(select(Campaign).where(Campaign.id == campaign_id))
        campaign = result.scalar_one_or_none()
        
        if not campaign:
            return
        
        campaign.status = CampaignStatus.RUNNING
        campaign.started_at = datetime.utcnow()
        await db.commit()
        
        result = await db.execute(select(TelegramAccount).where(TelegramAccount.id == campaign.account_id))
        account = result.scalar_one_or_none()
        
        result = await db.execute(select(MessageTemplate).where(MessageTemplate.id == campaign.message_template_id))
        template = result.scalar_one_or_none()
        
        if not account or not template:
            campaign.status = CampaignStatus.FAILED
            await db.commit()
            return
        
        usernames = campaign.target_usernames.split(",")
        
        for username in usernames:
            username = username.strip()
            
            result = await telegram_service.send_message(account, username, template.content)
            
            log = CampaignLog(
                campaign_id=campaign.id,
                target_username=username,
                message=template.content,
                status=result["status"],
                error_message=result.get("error")
            )
            db.add(log)
            
            if result["status"] == "success":
                campaign.messages_sent += 1
            else:
                campaign.messages_failed += 1
            
            await db.commit()
            
            await asyncio.sleep(campaign.delay_between_users)
        
        campaign.status = CampaignStatus.COMPLETED
        campaign.completed_at = datetime.utcnow()
        await db.commit()

@celery_app.task
def check_scheduled_campaigns():
    """Проверка и запуск запланированных кампаний"""
    asyncio.run(execute_scheduled_campaigns())

async def execute_scheduled_campaigns():
    """Выполнение запланированных кампаний"""
    async with async_session_maker() as db:
        result = await db.execute(
            select(Campaign).where(
                Campaign.status == CampaignStatus.SCHEDULED,
                Campaign.scheduled_at <= datetime.utcnow()
            )
        )
        campaigns = result.scalars().all()
        
        for campaign in campaigns:
            run_campaign.delay(campaign.id)

celery_app.conf.beat_schedule = {
    'check-scheduled-campaigns': {
        'task': 'tasks.check_scheduled_campaigns',
        'schedule': 60.0,
    },
}
