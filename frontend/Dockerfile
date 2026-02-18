# ============================================
# Frontend (Next.js) Docker 이미지 - Multi-stage
# ============================================
# 1단계(builder): 의존성 설치 후 next build 로 정적/서버 번들 생성
# 2단계: 빌드 결과만 복사해서 npm run start 로 실행 (이미지 크기·보안에 유리)

# ---------- 1단계: 빌드 ----------
FROM node:20-alpine AS builder
WORKDIR /app

# 패키지 파일만 먼저 복사 후 npm ci (캐시 활용, 소스 변경 시 여기서부터 다시 실행)
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

# 소스 전체 복사 후 빌드
COPY frontend/ .
COPY .env .env
RUN npm run build

# ---------- 2단계: 실행용 이미지 ----------
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

# builder 단계에서 만든 결과물만 가져옴 (node_modules, .next, public 등)
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.* ./
COPY .env .env

EXPOSE 3000
CMD ["npm", "run", "start"]