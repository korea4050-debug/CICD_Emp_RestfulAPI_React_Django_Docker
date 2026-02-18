"""
직원 API 입·출력 직렬화 (emp/serializers.py)
============================================
- API로 JSON을 주고받을 때, DB 모델 ↔ JSON 형태를 자동으로 변환해 줍니다.
- ModelSerializer를 쓰면 모델 필드가 그대로 API 필드가 됩니다.
"""
from rest_framework import serializers
from .models import EmployeeModel


class EmployeeSerializer(serializers.ModelSerializer):
    """
    EmployeeModel 을 JSON으로, JSON을 EmployeeModel 로 변환합니다.
    """
    class Meta:
        model = EmployeeModel
        fields = '__all__'  # 모델의 모든 필드(id, name, age, job, language, pay)를 API에 포함