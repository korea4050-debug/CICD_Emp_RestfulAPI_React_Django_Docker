/**
 * Redux 스토어 설정 (redux/store.ts)
 * ==================================
 * - 전역 상태를 하나의 스토어로 관리합니다.
 * - reducer 에 emp 를 넣었기 때문에 state.emp 로 직원 관련 상태에 접근합니다.
 * - RootState: useSelector((state: RootState) => ...) 에서 타입으로 사용
 * - RootDispatch: useDispatch<RootDispatch>() 에서 타입으로 사용
 */
import { configureStore } from "@reduxjs/toolkit";
import emp from "./empSlice";

export const store = configureStore({
  reducer: {
    emp, // state.emp 에 empSlice 상태가 들어갑니다.
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type RootDispatch = typeof store.dispatch;