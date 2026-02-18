# CursorReadME — 프로젝트 구조 설계

> **emp_RestfulAPI_React_Django_Docker**: 직원(Employee) 관리 REST API + React(Next.js) 프론트엔드, Django 백엔드, Docker 컨테이너 기반 풀스택 프로젝트

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **목적** | 직원 정보 CRUD를 REST API로 제공하고, Next.js 프론트에서 조회/등록/수정/삭제 |
| **아키텍처** | Monorepo, 3-Tier (Frontend / Backend API / DB), Reverse Proxy(Nginx) |
| **실행 방식** | Docker Compose로 DB → Backend → Frontend → Nginx 순서 기동 |

---

## 2. 전체 아키텍처

```
                    ┌─────────────────────────────────────────────────────────┐
                    │                    사용자 (브라우저)                      │
                    └───────────────────────────┬─────────────────────────────┘
                                                │
                                                │ HTTP (80)
                                                ▼
                    ┌─────────────────────────────────────────────────────────┐
                    │                      Nginx (Reverse Proxy)               │
                    │  • /         → Frontend (Next.js :3000)                   │
                    │  • /api/     → Backend (Django :8000)                     │
                    │  • /static/  → Django staticfiles                        │
                    └───────────────┬─────────────────────┬───────────────────┘
                                    │                     │
                    ┌───────────────▼───────────┐  ┌───────▼───────────────────┐
                    │   Frontend (Next.js)      │  │   Backend (Django)         │
                    │   • React + Redux RTK     │  │   • Django REST Framework  │
                    │   • Next.js App Router    │  │   • Gunicorn (3 workers)   │
                    │   • Port 3000             │  │   • Port 8000              │
                    └───────────────────────────┘  └───────────────┬────────────┘
                                                                   │
                                                    ┌──────────────▼──────────────┐
                                                    │   PostgreSQL 15             │
                                                    │   • DB: mydb                │
                                                    │   • Port 5432 (내부)        │
                                                    └─────────────────────────────┘
```

- **단일 진입점**: 사용자는 `http://호스트:80` 으로만 접속. Nginx가 경로에 따라 Frontend/Backend로 분기.
- **API 경로**: 프론트엔드에서 `/api/emp/` 로 요청하면 Nginx가 `backend:8000` 으로 프록시.

---

## 3. 디렉터리 구조

```
emp_RestfulAPI_React_Django_Docker/
├── .env                    # 환경 변수 (실제 값, .gitignore 대상)
├── .env.example            # 환경 변수 예시 (배포/공유용)
├── docker-compose.yml      # 서비스 오케스트레이션 (db, backend, frontend, nginx)
├── CursorReadME.md        # 본 문서 (Cursor용 구조 설계)
├── README.md              # 프로젝트 요약 및 Docker 명령어
│
├── nginx/
│   └── nginx.conf         # 리버스 프록시 설정, /api → backend, / → frontend
│
├── backend/               # Django REST API
│   ├── Dockerfile         # Python 3.11-slim, Gunicorn 실행 준비
│   ├── requirements.txt   # Django, DRF, psycopg2, gunicorn, python-dotenv, cors 등
│   ├── manage.py
│   ├── config/            # Django 프로젝트 설정
│   │   ├── settings.py    # DB(PostgreSQL), CORS, INSTALLED_APPS
│   │   ├── urls.py        # /admin/, /api/ → emp.urls
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── emp/               # 직원 앱
│       ├── models.py      # EmployeeModel (name, age, job, language, pay)
│       ├── serializers.py # EmployeeSerializer
│       ├── views.py       # EmployeeViewSet (ModelViewSet)
│       ├── urls.py        # Router: /api/emp/ → ViewSet
│       ├── admin.py
│       └── migrations/
│
└── frontend/              # Next.js (App Router)
    ├── Dockerfile         # Multi-stage: node:20 build → production run
    ├── package.json
    ├── next.config.ts
    ├── public/
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx
    │   │   ├── page.tsx   # Provider + Main 진입
    │   │   ├── page.module.css
    │   │   └── globals.css
    │   ├── components/
    │   │   ├── Main.tsx       # 모드 버튼(Register/Update/Delete/Reset), EmployList, Register/Update 조건부 렌더
    │   │   ├── EmployList.tsx # 직원 목록 테이블, 행 선택 시 selectId 디스패치
    │   │   ├── InforTable.tsx # (목록 표시 관련)
    │   │   ├── Register.tsx   # 신규 등록 폼
    │   │   └── Update.tsx    # 수정 폼
    │   ├── redux/
    │   │   ├── store.ts       # configureStore, reducer: { emp }
    │   │   ├── empSlice.ts    # mode, selectedId, upInfo, infos, loading, error + selectId/changeMode
    │   │   └── empApi.ts      # createAsyncThunk: fetchGet/Post/Put/DeleteEmployeeInfos
    │   └── types/
    │       └── type.ts        # Employee 인터페이스
    └── server/               # (json-server 등 로컬 목업용, 프로덕션에서는 미사용 가능)
        ├── db.json
        └── routes.json
```

---

## 4. 기술 스택

| 레이어 | 기술 | 비고 |
|--------|------|------|
| **Frontend** | Next.js (App Router), React, TypeScript, Redux Toolkit, Axios | SSR/정적 빌드 후 `npm run start` |
| **Backend** | Django 6.x, Django REST Framework, Gunicorn | 마이그레이션 후 Gunicorn 바인드 `0.0.0.0:8000` |
| **DB** | PostgreSQL 15 | Docker volume `postgres_data` |
| **Proxy** | Nginx Alpine | 포트 80, gzip, 보안 헤더, `/api/` → backend, `/` → frontend |
| **Runtime** | Docker, Docker Compose | backend는 `depends_on: db (healthy)` |

---

## 5. 백엔드 구조 (Django)

### 5.1 URL 라우팅

| URL | 처리 | 비고 |
|-----|------|------|
| `/admin/` | Django Admin | config/urls.py |
| `/api/` | `include("emp.urls")` | emp/urls.py 에서 Router 등록 |
| `/api/emp/` | EmployeeViewSet 목록·생성 | GET, POST |
| `/api/emp/{id}/` | EmployeeViewSet 상세·수정·삭제 | GET, PUT, PATCH, DELETE |

### 5.2 모델 (emp/models.py)

- **EmployeeModel**
  - `name` (CharField, max_length=100)
  - `age` (IntegerField)
  - `job` (CharField, max_length=100)
  - `language` (CharField, max_length=100)
  - `pay` (IntegerField)

### 5.3 시리얼라이저·뷰

- **EmployeeSerializer**: `model = EmployeeModel`, `fields = '__all__'`
- **EmployeeViewSet**: `ModelViewSet` + `queryset = EmployeeModel.objects.all()`, `serializer_class = EmployeeSerializer`

### 5.4 설정 요약 (config/settings.py)

- DB: `os.getenv("DB_*")` 로 PostgreSQL 연결.
- CORS: `CORS_ALLOWED_ORIGINS` 환경 변수로 허용 오리진 설정.
- 시크릿/호스트: `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS` 환경 변수 사용.

---

## 6. 프론트엔드 구조 (Next.js)

### 6.1 진입점·레이아웃

- **app/page.tsx**: `Provider(store)` 로 감싼 `<Main />` 렌더링.
- **app/layout.tsx**: 루트 레이아웃, 메타/폰트 등.

### 6.2 상태 관리 (Redux)

- **store**: `reducer: { emp }` 단일 슬라이스.
- **empSlice**:
  - 상태: `mode`, `selectedId`, `upInfo`, `infos`, `error`, `loading`.
  - 액션: `selectId(id)`, `changeMode(mode)`.
  - 모드: `"" | "register" | "update" | "delete" | "reset"`.
  - 비동기: `empApi` thunk들의 pending/fulfilled/rejected 처리.
- **empApi** (createAsyncThunk):
  - `fetchGetEmployeeInfos`: GET `/api/emp/`
  - `fetchPostEmployeeInfos`: POST `/api/emp/`
  - `fetchPutEmployeeInfos`: PUT `/api/emp/{id}/`
  - `fetchDeleteEmployeeInfos`: DELETE `/api/emp/{id}/`

API 베이스는 상대 경로 `/api/emp` 사용 → Nginx 통해 백엔드로 전달.

### 6.3 컴포넌트 역할

| 컴포넌트 | 역할 |
|----------|------|
| **Main** | 모드 버튼(Register/Update/Delete/Reset), 목록(EmployList), 모드에 따라 Register/Update 폼 표시. Delete 시 선택 항목으로 delete thunk 디스패치. |
| **EmployList** | 직원 목록 테이블, 행 선택 시 `selectId` 디스패치. |
| **InforTable** | 목록 테이블 공통 표시. |
| **Register** | 신규 직원 등록 폼 → `fetchPostEmployeeInfos` 디스패치. |
| **Update** | 선택된 직원 수정 폼 → `fetchPutEmployeeInfos` 디스패치. |

### 6.4 타입 (types/type.ts)

- **Employee**: `id`, `name`, `age`, `job`, `language`, `pay` (API 응답·폼과 일치).

---

## 7. Docker·인프라

### 7.1 서비스 의존성

```
db (healthy) → backend
backend      → (없음, db만 의존)
frontend     → backend (depends_on만, 실제 호출은 브라우저→Nginx→backend)
nginx        → frontend, backend
```

- Backend 시작 시: `python manage.py migrate && gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3`

### 7.2 Nginx (nginx/nginx.conf)

- **업스트림**: `frontend` (frontend:3000), `backend` (backend:8000).
- **location /**: 프론트엔드로 프록시, WebSocket 업그레이드 지원.
- **location /api/**: 백엔드로 프록시, 타임아웃 300초.
- **location /static/**: Django static 파일 (alias 경로는 배포 환경에 맞게 조정 가능).
- Gzip, `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection` 등 보안 헤더 적용.

### 7.3 볼륨

- `postgres_data`: DB 영속 저장.

---

## 8. 데이터 흐름 요약

1. **목록 조회**: 페이지 로드 또는 초기화 시 `fetchGetEmployeeInfos` → GET `/api/emp/` → `emp.infos` 갱신 → EmployList에 표시.
2. **행 선택**: 테이블에서 행 클릭 → `selectId(id)` → `upInfo` 갱신 → Update 폼에 반영.
3. **등록**: Register 모드 → 폼 입력 → `fetchPostEmployeeInfos` → POST `/api/emp/` → 성공 시 상태 반영.
4. **수정**: Update 모드 → 폼 수정 → `fetchPutEmployeeInfos` → PUT `/api/emp/{id}/` → `infos`/`upInfo` 갱신.
5. **삭제**: Delete 버튼 → `changeMode("delete")` + `fetchDeleteEmployeeInfos(upInfo)` → DELETE `/api/emp/{id}/` → 성공 시 목록에서 제거.

---

## 9. 환경 변수 (.env.example 기준)

| 변수 | 용도 |
|------|------|
| **PostgreSQL** | POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB |
| **Frontend** | NEXT_PUBLIC_API_BASE_URL (참고용, 실제 요청은 상대경로 `/api/emp` 사용) |
| **Django** | DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DJANGO_SECRET_KEY, DJANGO_ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS |

배포 시 `.env`를 복사한 뒤 `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`에 실제 도메인·IP 반영.

---

## 10. 프론트엔드 실행 방법

### Docker로 실행 (전체 스택)

```bash
docker compose up -d --build
```

- 브라우저에서 **http://localhost** 로 접속 (Nginx가 프론트/API 분기).
- 프론트엔드는 컨테이너 내부에서 `npm run start`(프로덕션 모드)로 동작.

### 로컬에서 프론트엔드만 개발 서버로 실행

```bash
cd frontend
npm install
npm run dev
```

- 브라우저에서 **http://localhost:3000** 로 접속.
- API는 백엔드가 떠 있어야 하며, 같은 머신에서 Django가 `http://localhost:8000` 이면 Next 설정/프록시 또는 `NEXT_PUBLIC_API_BASE_URL`로 `http://localhost:8000/api/emp` 지정 후 사용.

| 스크립트 | 설명 |
|----------|------|
| `npm run dev` | 개발 서버 (Hot reload, 기본 포트 3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과물로 프로덕션 서버 실행 |

---

## 11. 백엔드 실행 방법

### Docker로 실행 (권장: DB 포함)

```bash
# 프로젝트 루트에서
docker compose up -d --build
```

- **backend** 서비스가 DB 건강 체크 후 자동 기동.
- 컨테이너 내부 실행 순서: `python manage.py migrate` → `gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3`.
- API는 **http://localhost/api/** (Nginx 경유) 또는 Nginx 없이 백엔드만 띄울 경우 `docker compose up backend db` 후 **http://localhost:8000** (포트 노출 추가 시).
- `docker-compose.yml`에서 backend는 `expose: 8000`만 있어서, 외부에서 직접 8000 접근하려면 `ports: "8000:8000"` 추가 필요. 보통은 Nginx(80)로만 접근.

**백엔드만 재빌드 후 실행:**

```bash
docker compose build --no-cache backend
docker compose up -d backend
```

---

### 로컬에서 백엔드만 실행 (개발용)

**1. 가상환경 및 패키지**

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
# source venv/bin/activate

pip install -r requirements.txt
```

**2. 환경 변수**

- 프로젝트 루트의 `.env`를 사용하거나, `backend/`에 `.env` 복사.
- **로컬에서 DB를 Docker로 쓸 때**: `DB_HOST=localhost`, `DB_PORT=5432`, 나머지는 `.env.example`과 동일하게 맞춤.
- **로컬 PostgreSQL 사용 시**: `DB_HOST=localhost`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`를 로컬 DB에 맞게 설정.

**3. 마이그레이션 및 서버 기동**

```bash
# backend/ 에서 (venv 활성화된 상태)
python manage.py migrate
python manage.py runserver
```

- API 주소: **http://127.0.0.1:8000** (예: **http://127.0.0.1:8000/api/emp/**).
- 프론트엔드를 로컬(`npm run dev`)에서 띄울 때는 CORS에 `http://localhost:3000` 이 포함되어 있어야 함.

| 구분 | 로컬 실행 | Docker 실행 |
|------|-----------|-------------|
| **실행** | `python manage.py runserver` | `migrate` 후 `gunicorn` |
| **DB** | 로컬 PostgreSQL 또는 Docker `db` 서비스 (`DB_HOST=localhost`) | Compose `db` 서비스 (`DB_HOST=db`) |
| **접속** | http://127.0.0.1:8000 | Nginx 경유 http://localhost/api/ 또는 backend:8000 내부 |

---

## 12. DB(PostgreSQL) 실행 방법

### Docker로 실행 (권장)

**전체 스택과 함께 DB 실행**

```bash
# 프로젝트 루트에서
docker compose up -d --build
```

- **db** 서비스가 PostgreSQL 15 이미지로 기동.
- 포트 **5432**가 호스트에 노출되어 있어, 로컬 백엔드에서 `DB_HOST=localhost`로 접속 가능.
- 데이터는 **postgres_data** 볼륨에 저장되어 컨테이너를 내려도 유지됨.

**DB만 실행 (백엔드/프론트 없이)**

```bash
docker compose up -d db
```

- Django 등 다른 서비스를 띄우지 않고 DB만 사용할 때 (로컬에서 `runserver`로 백엔드 실행 시 등).

**DB 관련 환경 변수 (.env)**

| 변수 | 용도 | 예시 |
|------|------|------|
| POSTGRES_USER | DB 슈퍼유저 | admin |
| POSTGRES_PASSWORD | 슈퍼유저 비밀번호 | admin |
| POSTGRES_DB | 생성할 DB 이름 | mydb |

**Docker DB 상태·로그 확인**

```bash
docker compose ps db
docker compose logs -f db
```

**볼륨까지 삭제 (데이터 초기화)**

```bash
docker compose down -v
# 또는
docker compose down --rmi all -v
```

- `-v` 옵션으로 **postgres_data** 볼륨이 삭제되며, DB 데이터가 모두 사라짐.

---

### 로컬에서 PostgreSQL 실행 (개발용)

**1. PostgreSQL 설치**

- **Windows**: [PostgreSQL 공식 설치 프로그램](https://www.postgresql.org/download/windows/) 또는 Chocolatey `choco install postgresql15`.
- **macOS**: `brew install postgresql@15` 후 `brew services start postgresql@15`.
- **Linux**: `sudo apt install postgresql-15` (Ubuntu/Debian) 등 배포판에 맞게 설치.

**2. DB·유저 생성**

- 설치 시 기본 슈퍼유저 `postgres`로 접속 후, 프로젝트용 DB·유저를 만들거나 `.env.example`과 맞춤.

```bash
# psql 접속 (설치 경로에 따라 다름)
psql -U postgres

# SQL로 DB·유저 생성 (.env.example 기준에 맞출 경우)
CREATE USER admin WITH PASSWORD 'admin';
CREATE DATABASE mydb OWNER admin;
\q
```

**3. 백엔드 환경 변수**

- 백엔드가 로컬 PostgreSQL에 붙도록 `.env`(또는 backend용 .env)에서 다음처럼 설정.

| 변수 | 로컬 DB 사용 시 |
|------|-----------------|
| DB_HOST | localhost |
| DB_PORT | 5432 (기본값, settings에 없으면 5432 사용) |
| DB_NAME | mydb (위에서 만든 DB 이름) |
| DB_USER | admin |
| DB_PASSWORD | admin |

**4. Django 마이그레이션**

- 로컬 백엔드 실행 시: `python manage.py migrate`로 테이블 생성.

| 구분 | 로컬 실행 | Docker 실행 |
|------|-----------|-------------|
| **실행** | OS에 설치한 PostgreSQL 서비스 | `docker compose up -d db` (postgres:15) |
| **접속 호스트** | 백엔드 `.env`: `DB_HOST=localhost` | Compose 내부: `DB_HOST=db`, 로컬에서 접속 시 `localhost:5432` |
| **데이터 저장** | 로컬 PostgreSQL 데이터 디렉터리 | Docker 볼륨 `postgres_data` |
| **초기화** | DB 드롭 후 재생성 또는 `migrate` 롤백 | `docker compose down -v` |

---

## 13. 주요 명령어 (Docker)

```bash
# 전체 빌드 및 백그라운드 실행
docker compose up -d --build

# 전체 중지 및 볼륨·이미지 제거
docker compose down --rmi all -v

# 프론트엔드만 캐시 없이 재빌드
docker compose build --no-cache frontend

# 로그 확인
docker compose logs -f
docker compose logs -f backend
docker compose logs -f frontend
```

---

## 14. Cursor 작업 시 참고

- **API 수정**: `backend/emp/` (models → serializers → views → urls). 모델 변경 시 `migrations` 생성·적용.
- **프론트 상태·API 연동**: `frontend/src/redux/empSlice.ts`, `empApi.ts`. 타입은 `types/type.ts`.
- **UI/페이지**: `frontend/src/app/`, `frontend/src/components/`.
- **프록시/경로**: `nginx/nginx.conf`, 백엔드 URL prefix는 `config/urls.py` + `emp/urls.py`.
- **환경**: 실제 값은 `.env`, 템플릿은 `.env.example` 참고.

이 문서를 기준으로 기능 추가·리팩터링·배포 시 경로와 역할을 빠르게 찾을 수 있습니다.
