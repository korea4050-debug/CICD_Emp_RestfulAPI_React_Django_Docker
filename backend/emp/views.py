"""
직원 API 뷰 (emp/views.py)
=========================
- ModelViewSet 한 개로 목록 조회·생성·상세·수정·삭제를 모두 처리합니다.
- 아래 docstring에 적힌 URL은 emp/urls.py 의 Router가 자동으로 붙여 줍니다.
"""
from rest_framework.viewsets import ModelViewSet
from .models import EmployeeModel
from .serializers import EmployeeSerializer


class EmployeeViewSet(ModelViewSet):
    """
    직원(Employee) CRUD API
    -----------------------
    GET     /api/emp/         → 전체 목록
    POST    /api/emp/         → 새 직원 등록
    GET     /api/emp/{id}/    → 한 명 상세
    PUT     /api/emp/{id}/    → 한 명 전체 수정
    PATCH   /api/emp/{id}/    → 한 명 일부만 수정
    DELETE  /api/emp/{id}/    → 한 명 삭제
    """
    queryset = EmployeeModel.objects.all()   # 조회/수정/삭제 대상이 되는 데이터 집합
    serializer_class = EmployeeSerializer     # JSON 변환에 사용할 시리얼라이저
