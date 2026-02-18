/**
 * 직원(emp) Redux 슬라이스 (redux/empSlice.ts)
 * ===========================================
 * - 직원 목록(infos), 선택된 직원(upInfo), 화면 모드(register/update/delete 등)를 전역 상태로 관리합니다.
 * - reducers: 동기 액션 (selectId, changeMode)
 * - extraReducers: empApi 의 비동기 thunk 결과(pending/fulfilled/rejected)에 따라 상태를 갱신합니다.
 */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  fetchDeleteEmployeeInfos,
  fetchGetEmployeeInfos,
  fetchPostEmployeeInfos,
  fetchPutEmployeeInfos,
} from "@/redux/empApi";
import { Employee } from "@/types/type";

// 폼 초기값·빈 객체로 쓸 때 사용하는 기본 직원 데이터
export const tempEmp: Employee = {
  id: "",
  name: "",
  age: 0,
  job: "",
  language: "",
  pay: 0,
};

// 화면 모드: 빈 문자열 | 등록 | 수정 | 삭제 | 리셋
export type Mode = "" | "register" | "update" | "delete" | "reset";

export interface ModeItems {
  id: Mode;
  label: string;
}

// 상단 버튼에 쓸 모드 목록 (한국어 라벨)
export const modes: ModeItems[] = [
  { id: "register", label: "등록" },
  { id: "update", label: "수정" },
  { id: "delete", label: "삭제" },
  { id: "reset", label: "초기화" },
];

interface EmpState {
  mode: Mode;
  selectedId: string;   // 테이블에서 선택한 직원 id
  upInfo: Employee;     // 선택된 한 명 정보 (상세/수정 폼에 사용)
  infos: Employee[];    // 전체 직원 목록 (API에서 받아온 데이터)
  error: string | null;
  loading: boolean;
}

const initialState: EmpState = {
  mode: "",
  selectedId: "",
  upInfo: tempEmp,
  infos: [],
  error: null,
  loading: false,
};

const empSlice = createSlice({
  name: "empSlice",
  initialState,
  reducers: {
    // 테이블에서 직원을 클릭했을 때: 선택 id와 해당 직원 정보를 upInfo에 넣습니다.
    selectId(state: EmpState, action: PayloadAction<string>) {
      state.selectedId = action.payload;
      state.upInfo = state.infos.filter((info) => info.id === action.payload)[0];
    },
    // Register/Update/Delete/Reset 버튼을 눌렀을 때 모드를 바꿉니다.
    changeMode(state: EmpState, action: PayloadAction<Mode>) {
      state.mode = action.payload;
    },
  },
  // empApi 의 비동기 요청 결과에 따라 loading, infos, upInfo, error 를 갱신합니다.
  extraReducers: (builder) => {
    builder
      .addCase(fetchGetEmployeeInfos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGetEmployeeInfos.fulfilled, (state, action) => {
        state.loading = false;
        state.infos = action.payload;
      })
      .addCase(fetchGetEmployeeInfos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "load failed";
      })
      .addCase(fetchPostEmployeeInfos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostEmployeeInfos.fulfilled, (state, action) => {
        state.loading = false;
        state.upInfo = action.payload;
      })
      .addCase(fetchPostEmployeeInfos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "load failed";
      })
      .addCase(fetchPutEmployeeInfos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPutEmployeeInfos.fulfilled, (state, action) => {
        state.loading = false;
        state.infos = state.infos.map((info) =>
          info.id === state.selectedId
            ? { ...action.payload, id: String(info.id) }
            : info
        );
        state.upInfo = action.payload;
      })
      .addCase(fetchPutEmployeeInfos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "load failed";
      })
      .addCase(fetchDeleteEmployeeInfos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDeleteEmployeeInfos.fulfilled, (state) => {
        state.loading = false;
        if (state.mode === "delete") {
          state.infos = state.infos.filter((info) => info.id !== state.selectedId);
          state.upInfo = tempEmp;
        }
      })
      .addCase(fetchDeleteEmployeeInfos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "load failed";
      });
  },
});

export const { selectId, changeMode } = empSlice.actions;
export default empSlice.reducer;