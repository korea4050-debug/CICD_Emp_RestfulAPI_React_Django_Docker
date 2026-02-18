# ============================================
# Backend (Django) Docker 이미지 정의
# ============================================
# docker compose up 시 이 Dockerfile로 backend 이미지를 빌드합니다.
# 실제 서버 실행은 docker-compose.yml 의 command에서 migrate 후 gunicorn으로 합니다.

# Python 3.11 경량 이미지를 기반으로 합니다.
FROM python:3.11-slim

# 출력이 버퍼링되지 않게 해서 로그를 바로 볼 수 있게 합니다. /app 을 Python 경로에 추가.
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONPATH=/app

WORKDIR /app

# psycopg2 등 빌드에 필요한 도구 설치 후 캐시 삭제로 이미지 크기 줄이기
RUN apt-get update \
    && apt-get install -y --no-install-recommends build-essential \
    && rm -rf /var/lib/apt/lists/*

# 의존성 파일 먼저 복사 후 설치 (레이어 캐시 활용)
COPY requirements.txt ./
RUN python -m pip install --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

# 프로젝트 코드 전체 복사 (config, emp, manage.py 등)
COPY . .

# 이 컨테이너가 8000 포트를 사용한다고 알림 (실제 실행은 docker-compose command)
EXPOSE 8000
