/**
 * 직원 목록 컴포넌트 (components/EmployList.tsx)
 * =============================================
 * - 마운트 시/upInfo 변경 시 API에서 직원 목록을 가져옵니다 (fetchGetEmployeeInfos).
 * - 이름 버튼을 클릭하면 해당 직원을 선택(selectId)하고, InforTable에 상세가 표시됩니다.
 */
import React, { useEffect } from "react";
import InforTable from "@/components/InforTable";
import { useSelector, useDispatch } from "react-redux";
import { RootState, RootDispatch } from "@/redux/store";
import { selectId } from "@/redux/empSlice";
import styled from "styled-components";
import { fetchGetEmployeeInfos } from "@/redux/empApi";

// 모드 버튼(Register/Update/Delete/Reset)을 감싸는 스타일 컴포넌트 (Main.tsx에서도 사용)
export const Buttons = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 20px;
`;

const EmployList = () => {
  const { infos, upInfo } = useSelector((state: RootState) => state.emp);
  const dispatch = useDispatch<RootDispatch>();

  useEffect(() => {
    dispatch(fetchGetEmployeeInfos());
  }, [dispatch, upInfo]);

  return (
    <>
      <Buttons>
        {infos.map((info) => (
          <button key={info.id} onClick={() => dispatch(selectId(info.id))}>
            {info.name}
          </button>
        ))}
      </Buttons>
      <InforTable />
    </>
  );
};

export default EmployList;