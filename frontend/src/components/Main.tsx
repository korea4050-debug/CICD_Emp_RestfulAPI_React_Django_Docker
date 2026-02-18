/**
 * 메인 화면 컴포넌트 (components/Main.tsx)
 * ========================================
 * - 직원 목록(EmployList), 모드 버튼(Register/Update/Delete/Reset), 등록/수정 폼을 배치합니다.
 * - Delete 버튼을 누르면 선택된 직원(upInfo)으로 삭제 API를 호출합니다.
 */
import React, { useState } from "react";
import EmployList from "@/components/EmployList";
import Register from "@/components/Register";
import Update from "@/components/Update";
import { modes, ModeItems } from "@/redux/empSlice";
import { useDispatch, useSelector } from "react-redux";
import { changeMode } from "@/redux/empSlice";
import { Buttons } from "@/components/EmployList";
import { RootDispatch, RootState } from "@/redux/store";
import { fetchDeleteEmployeeInfos } from "@/redux/empApi";
import { Mode } from "@/redux/empSlice";

const Main = () => {
  const [modeItems] = useState<ModeItems[]>(modes);
  const { mode, upInfo } = useSelector((state: RootState) => state.emp);
  const dispatch = useDispatch<RootDispatch>();

  // 모드 버튼 클릭: 모드 변경 + Delete면 선택된 직원 삭제 API 호출
  const handleMode = (id: Mode) => {
    dispatch(changeMode(id));
    if (id === "delete") {
      dispatch(fetchDeleteEmployeeInfos(upInfo));
    }
  };

  return (
    <>
      <div>
        <EmployList />
      </div>
      <Buttons>
        {modeItems?.map((item) => (
          <button key={item.id} onClick={() => handleMode(item.id)}>
            {item.label}
          </button>
        ))}
      </Buttons>
      <div>
        {mode === "register" && <Register />}
        {mode === "update" && <Update />}
      </div>
    </>
  );
};

export default Main;