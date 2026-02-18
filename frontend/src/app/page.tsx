"use client"
/**
 * 메인 페이지 (app/page.tsx)
 * ========================
 * - Next.js App Router 기준으로 "/" 경로에 보여지는 페이지입니다.
 * - Redux Store를 Provider로 감싸서 하위 컴포넌트에서 useSelector/useDispatch를 쓸 수 있게 합니다.
 */
import Main from "@/components/Main";
import { Provider } from "react-redux";
import { store } from "@/redux/store";

export default function Home() {
  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
}
