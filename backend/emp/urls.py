"""
직원 API URL 등록 (emp/urls.py)
===============================
- config/urls.py 에서 /api/ 로 include 되므로, 실제 경로는 /api/emp/ 가 됩니다.
- DefaultRouter가 ViewSet에 맞춰 목록·상세·생성·수정·삭제 URL을 자동 생성합니다.
"""
from rest_framework.routers import DefaultRouter
from .views import EmployeeViewSet

router = DefaultRouter()
# "emp" 로 등록 → /api/emp/ (목록·생성), /api/emp/1/ (상세·수정·삭제) 등이 생깁니다.
router.register(r"emp", EmployeeViewSet)

# config/urls.py 의 include("emp.urls") 가 이 urlpatterns 를 사용합니다.
urlpatterns = router.urls
