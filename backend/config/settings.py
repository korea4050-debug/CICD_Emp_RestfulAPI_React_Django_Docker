"""
Django 프로젝트 설정 파일 (config/settings.py)
==============================================
- 이 파일은 Django 앱이 사용할 DB, 보안키, 앱 목록, CORS 등을 정의합니다.
- .env 파일에서 환경 변수를 읽어옵니다. (로컬/도커 구분은 .env의 DB_HOST 등으로 조정)
"""

# ---------- 환경 변수 로드 ----------
# .env 파일의 값을 os.getenv()로 사용할 수 있게 합니다.
import os
from dotenv import load_dotenv
load_dotenv()

from pathlib import Path

# ---------- 기본 경로 ----------
# 프로젝트 루트 경로 (backend 폴더). 여기서 'subdir' 같은 경로를 잡을 때 사용합니다.
BASE_DIR = Path(__file__).resolve().parent.parent

# ---------- 보안/디버그 ----------
# 배포 시 반드시 다른 값으로 바꾸고, 외부에 노출하면 안 됩니다.
SECRET_KEY = os.getenv("DJANGO_SECRET_KEY")
# True면 디버그 모드 (에러 시 상세 페이지). 운영 환경에서는 False 권장.
DEBUG = True
# 이 호스트에서만 Django가 동작합니다. 쉼표로 구분해 여러 개 지정 가능.
ALLOWED_HOSTS = os.getenv("DJANGO_ALLOWED_HOSTS").split(",")

# ---------- 설치된 앱 ----------
# 'emp'는 우리가 만든 직원(Employee) 앱입니다.
# corsheaders: 프론트(다른 도메인/포트)에서 API 호출 허용.
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    "emp",                    # 직원 CRUD API 앱
    'corsheaders',            # CORS: 프론트엔드에서 API 호출 허용
    'django_extensions',
]

# ---------- 미들웨어 ----------
# 요청/응답이 지나가는 순서대로 실행됩니다. CORS는 가능한 한 위에 두는 것이 좋습니다.
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'corsheaders.middleware.CorsMiddleware',  # CORS 처리 (다른 도메인 요청 허용)
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# ---------- URL 설정 ----------
# 모든 URL은 config/urls.py 에서 시작하고, /api/ 는 emp/urls.py 로 넘깁니다.
ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# ---------- 데이터베이스 (PostgreSQL) ----------
# Docker 사용 시 DB_HOST=db, 로컬에서 Docker DB 사용 시 DB_HOST=localhost 로 .env 설정.
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv("DB_NAME"),
        'USER': os.getenv("DB_USER"),
        'PASSWORD': os.getenv("DB_PASSWORD"),
        'HOST': os.getenv("DB_HOST"),
        'PORT': '5432',
    }
}

# ---------- 비밀번호 검증 (관리자/유저 비밀번호 강도 검사) ----------
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# ---------- 언어/시간 ----------
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# ---------- 정적 파일 (CSS, JS, 이미지) ----------
STATIC_URL = 'static/'

# ---------- 기본 설정 ----------
# 모델에서 primary key를 지정하지 않으면 자동으로 BigAutoField 사용.
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# ---------- CORS (Cross-Origin) ----------
# 여기에 적힌 출처(예: http://localhost:3000)에서만 API 요청을 허용합니다.
CORS_ALLOWED_ORIGINS = os.getenv("CORS_ALLOWED_ORIGINS").split(",")
