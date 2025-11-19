from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List
from models import UserRole, AccountStatus, CampaignStatus

class UserBase(BaseModel):
    username: str
    email: Optional[EmailStr] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(UserBase):
    id: int
    role: UserRole
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TelegramAccountCreate(BaseModel):
    phone: str
    api_id: int
    api_hash: str

class TelegramAccountResponse(BaseModel):
    id: int
    phone: str
    status: AccountStatus
    messages_sent_today: int
    last_message_at: Optional[datetime]
    created_at: datetime
    
    class Config:
        from_attributes = True

class MessageTemplateCreate(BaseModel):
    name: str
    content: str
    variables: Optional[str] = None

class MessageTemplateResponse(BaseModel):
    id: int
    name: str
    content: str
    variables: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

class CampaignCreate(BaseModel):
    name: str
    account_id: int
    target_usernames: List[str]
    message_template_id: int
    scheduled_at: Optional[datetime] = None
    delay_between_messages: int = 5
    delay_between_users: int = 15

class CampaignResponse(BaseModel):
    id: int
    name: str
    status: CampaignStatus
    messages_sent: int
    messages_failed: int
    created_at: datetime
    started_at: Optional[datetime]
    completed_at: Optional[datetime]
    
    class Config:
        from_attributes = True
