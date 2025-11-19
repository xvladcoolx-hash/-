#!/usr/bin/env python3
"""
Генератор ключей для конфигурации
"""

import secrets
from cryptography.fernet import Fernet

def generate_secret_key(length=64):
    """Генерация SECRET_KEY для JWT"""
    return secrets.token_urlsafe(length)

def generate_encryption_key():
    """Генерация ENCRYPTION_KEY для Fernet"""
    return Fernet.generate_key().decode()

if __name__ == "__main__":
    print("=" * 60)
    print("ГЕНЕРАТОР КЛЮЧЕЙ ДЛЯ .ENV ФАЙЛА")
    print("=" * 60)
    print()
    print("Скопируйте эти значения в ваш .env файл:")
    print()
    print(f"SECRET_KEY={generate_secret_key()}")
    print(f"ENCRYPTION_KEY={generate_encryption_key()}")
    print()
    print("=" * 60)
    print("⚠️  ВАЖНО: Храните эти ключи в секрете!")
    print("=" * 60)
