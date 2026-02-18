"""
프로젝트 메인 URL 설정 (config/urls.py)
=======================================
- 브라우저/클라이언트가 요청한 경로를 어떤 앱으로 넘길지 결정합니다.
- /admin/  → Django 관리자 페이지
- /api/    → emp 앱의 URL로 전달 (실제 직원 API는 emp/urls.py 에서 /api/emp/ 등으로 등록)
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),   # Django 관리자: http://서버/admin/
    path('api/', include("emp.urls")),  # /api/ 로 시작하는 주소는 emp/urls.py 에서 처리
]
