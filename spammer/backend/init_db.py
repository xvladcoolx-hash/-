import asyncio
from database import engine, Base
from models import User, TelegramAccount, MessageTemplate, Campaign, CampaignLog, Blacklist
from security import get_password_hash

async def init_database():
    """Инициализация базы данных"""
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    
    print("✅ База данных инициализирована")
    
    from database import async_session_maker
    async with async_session_maker() as session:
        # Используем простой хеш для первого запуска
        import hashlib
        simple_hash = hashlib.sha256("admin123".encode()).hexdigest()
        
        admin = User(
            username="admin",
            email="admin@example.com",
            hashed_password=simple_hash,
            role="admin"
        )
        session.add(admin)
        await session.commit()
        print("✅ Создан администратор: admin / admin123")

if __name__ == "__main__":
    asyncio.run(init_database())
