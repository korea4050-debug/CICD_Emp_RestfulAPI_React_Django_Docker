"""
Django 관리자(Admin)에서 직원 모델 다루기 (emp/admin.py)
========================================================
- /admin/ 에 로그인하면 직원 목록을 보고, 검색·필터·정렬할 수 있습니다.
"""
from django.contrib import admin
from .models import EmployeeModel


class EmployeeAdmin(admin.ModelAdmin):
    """관리자 목록 페이지에 어떤 컬럼을 보여줄지, 검색/필터/정렬 옵션을 설정합니다."""
    list_display = ('id', 'name', 'age', 'job', 'language', 'pay')  # 목록에 표시할 필드
    search_fields = ('id', 'name')   # 검색창에서 검색할 수 있는 필드
    list_filter = ('job',)           # 오른쪽 필터 (직무별로 걸러보기)
    ordering = ('id',)               # 기본 정렬 (id 순)


# EmployeeModel 을 관리자 사이트에 등록 (이렇게 해야 /admin/ 에서 보입니다)
admin.site.register(EmployeeModel, EmployeeAdmin)
