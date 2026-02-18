#!/usr/bin/env python
"""
Django 관리 스크립트 (manage.py)
================================
- 터미널에서 django-admin 대신 이 파일로 명령을 실행합니다.
  예: python manage.py runserver, python manage.py migrate, python manage.py makemigrations
- 가상환경(venv)을 활성화한 뒤 사용하는 것이 좋습니다.
"""
import os
import sys


def main():
    """Django 설정 모듈을 지정하고, 명령줄 인자를 Django에 넘깁니다."""
    # 어떤 설정 파일을 쓸지 지정 (config/settings.py)
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Django를 찾을 수 없습니다. 설치했는지, 가상환경을 활성화했는지 확인해 주세요."
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == '__main__':
    main()
