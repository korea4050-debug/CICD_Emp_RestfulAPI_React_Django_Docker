/**
 * 직원 수정 폼 (components/Update.tsx)
 * ===================================
 * - Redux의 upInfo(선택된 직원)를 초기값으로 폼을 채웁니다.
 * - upInfo가 바뀌면(다른 직원 선택 시) 폼 값도 갱신됩니다.
 * - 제출 시 PUT /api/emp/{id}/ 로 수정 후 목록을 다시 불러옵니다.
 */
import React, { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Form, Input, Label } from "@/components/Register";
import { useDispatch, useSelector } from "react-redux";
import { tempEmp } from "@/redux/empSlice";
import { Employee } from "@/types/type";
import { RootDispatch, RootState } from "@/redux/store";
import { fetchGetEmployeeInfos, fetchPutEmployeeInfos } from "@/redux/empApi";

const Update = () => {
  const { upInfo } = useSelector((state: RootState) => state.emp);
  const [empInfo, setEmpInfo] = useState<Employee>(upInfo);
  const dispatch = useDispatch<RootDispatch>();

  // 목록에서 다른 직원을 선택하면 폼에 그 직원 정보 반영
  useEffect(() => {
    setEmpInfo(upInfo);
  }, [upInfo]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmpInfo((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(fetchPutEmployeeInfos(empInfo));
    setEmpInfo(tempEmp);
    dispatch(fetchGetEmployeeInfos());
  };
  return (
    <Form onSubmit={handleSubmit}>
      <Label>이름
        <Input type="text" name="name" value={empInfo.name} onChange={handleChange} />
      </Label>
      <Label>나이
        <Input type="number" name="age" value={empInfo.age} onChange={handleChange} />
      </Label>
      <Label>직무
        <Input type="text" name="job" value={empInfo.job} onChange={handleChange} />
      </Label>
      <Label>언어
        <Input type="text" name="language" value={empInfo.language} onChange={handleChange} />
      </Label>
      <Label>급여
        <Input type="number" name="pay" value={empInfo.pay} onChange={handleChange} />
      </Label>
      <button type="submit">수정</button>
    </Form>
  );
};

export default Update;