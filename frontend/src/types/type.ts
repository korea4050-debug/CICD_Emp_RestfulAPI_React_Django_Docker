/**
 * 직원(Employee) 타입 정의 (types/type.ts)
 * ========================================
 * - API 요청/응답과 폼 입력에서 공통으로 사용하는 직원 객체 형태입니다.
 * - Django 모델(EmployeeModel)과 필드가 맞춰져 있습니다.
 */
export interface Employee {
  id: string;
  name: string;
  age: number;
  job: string;
  language: string;
  pay: number;
}