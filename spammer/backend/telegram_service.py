import asyncio
from telethon import TelegramClient
from telethon.errors import (
    FloodWaitError, PeerFloodError, UserBannedInChannelError,
    ChatWriteForbiddenError, UsernameNotOccupiedError
)
from typing import List, Optional
from datetime import datetime, timedelta
from models import TelegramAccount, AccountStatus
from security import encrypt_data, decrypt_data

class TelegramService:
    def __init__(self):
        self.clients = {}
    
    async def create_client(self, account: TelegramAccount) -> TelegramClient:
        """Создание клиента Telegram"""
        client = TelegramClient(
            f"sessions/{account.phone}",
            account.api_id,
            account.api_hash
        )
        await client.connect()
        return client
    
    async def authorize_account(self, phone: str, api_id: int, api_hash: str, code: str, password: Optional[str] = None):
        """Авторизация аккаунта"""
        client = TelegramClient(f"sessions/{phone}", api_id, api_hash)
        await client.connect()
        
        try:
            await client.sign_in(phone, code)
        except Exception as e:
            if "password" in str(e).lower() and password:
                await client.sign_in(password=password)
            else:
                raise
        
        session_string = client.session.save()
        await client.disconnect()
        
        return encrypt_data(session_string)
    
    async def send_message(self, account: TelegramAccount, username: str, message: str) -> dict:
        """Отправка сообщения"""
        client = await self.create_client(account)
        
        try:
            entity = await client.get_entity(username)
            await client.send_message(entity, message)
            
            return {"status": "success", "username": username}
            
        except FloodWaitError as e:
            return {
                "status": "flood_wait",
                "username": username,
                "wait_seconds": e.seconds
            }
        except PeerFloodError:
            return {
                "status": "peer_flood",
                "username": username,
                "error": "Аккаунт временно ограничен"
            }
        except UsernameNotOccupiedError:
            return {
                "status": "not_found",
                "username": username,
                "error": "Пользователь не найден"
            }
        except Exception as e:
            return {
                "status": "error",
                "username": username,
                "error": str(e)
            }
        finally:
            await client.disconnect()
    
    async def check_spam_status(self, account: TelegramAccount) -> bool:
        """Проверка статуса спам-блока через @SpamBot"""
        client = await self.create_client(account)
        
        try:
            spam_bot = await client.get_entity('@SpamBot')
            await client.send_message(spam_bot, '/start')
            await asyncio.sleep(3)
            
            messages = []
            async for message in client.iter_messages(spam_bot, limit=3):
                if message.text:
                    messages.append(message.text.lower())
            
            full_text = " ".join(messages)
            
            restriction_keywords = ['spam', 'block', 'restriction', 'ban', 'limit']
            for keyword in restriction_keywords:
                if keyword in full_text:
                    return False
            
            return True
            
        except Exception as e:
            print(f"Ошибка проверки спам-статуса: {e}")
            return True
        finally:
            await client.disconnect()

telegram_service = TelegramService()
