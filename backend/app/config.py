import os
from datetime import timedelta

class Config:
    def __call__(self):
        return self

    SECRET_KEY = os.environ.get('SECRET_KEY','dev')
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL','sqlite:///app.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY','change-me')
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=7)
    ALLOWED_ORIGINS = os.environ.get('ALLOWED_ORIGINS','*')
    LOG_LEVEL = os.environ.get('LOG_LEVEL','INFO')
    REGION = os.environ.get('REGION','US')
