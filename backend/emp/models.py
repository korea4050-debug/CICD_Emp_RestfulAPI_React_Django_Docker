"""
직원(Employee) 모델 정의 (emp/models.py)
========================================
- DB에 저장될 테이블 구조를 클래스로 정의합니다.
- 필드를 추가/수정한 뒤에는 반드시: python manage.py makemigrations → migrate
"""
from django.db import models


class EmployeeModel(models.Model):
    """
    직원 한 명의 정보를 담는 모델.
    Django가 이 클래스를 보고 DB에 emp_employeemodel 같은 테이블을 만듭니다.
    """
    name = models.CharField(max_length=100)      # 이름
    age = models.IntegerField()                 # 나이
    job = models.CharField(max_length=100)     # 직무
    language = models.CharField(max_length=100)  # 사용 언어
    pay = models.IntegerField()                # 급여

    def __str__(self):
        """관리자 페이지나 쉘에서 객체를 출력할 때 보여줄 문자열 (이름)"""
        return self.name
