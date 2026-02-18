/**
 * 직원 API 비동기 액션 (redux/empApi.ts)
 * ======================================
 * - createAsyncThunk 로 Django API(/api/emp/)를 호출하고, 결과는 empSlice의 extraReducers에서 처리합니다.
 * - API_URL 은 상대 경로이므로 Nginx가 /api 를 backend로 넘겨주는 구조에서 그대로 사용 가능합니다.
 */
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Employee } from "@/types/type";

const API_URL = "/api/emp";

// 전체 직원 목록 조회 (GET /api/emp/)
export const fetchGetEmployeeInfos = createAsyncThunk<
  Employee[],
  void,
  { rejectValue: string }
>("fetchGetEmployeeInfos", async (_, thunkAPI) => {
  try {
    const response = await axios.get(`${API_URL}/`);
    return response.data;
  } catch {
    return thunkAPI.rejectWithValue("Failed to load data");
  }
});

// 새 직원 등록 (POST /api/emp/)
export const fetchPostEmployeeInfos = createAsyncThunk<
  Employee,
  Employee,
  { rejectValue: string }
>("fetchPostEmployeeInfos", async (empInfo, thunkAPI) => {
  try {
    const response = await axios.post(`${API_URL}/`, empInfo);
    return response.data;
  } catch {
    return thunkAPI.rejectWithValue("Failed to insert data");
  }
});

// 직원 정보 수정 (PUT /api/emp/{id}/)
export const fetchPutEmployeeInfos = createAsyncThunk<
  Employee,
  Employee,
  { rejectValue: string }
>("fetchPutEmployeeInfos", async (empInfo, thunkAPI) => {
  try {
    const response = await axios.put(`${API_URL}/${empInfo.id}/`, empInfo);
    return response.data;
  } catch {
    return thunkAPI.rejectWithValue("Failed to update data");
  }
});

// 직원 삭제 (DELETE /api/emp/{id}/)
export const fetchDeleteEmployeeInfos = createAsyncThunk<
  Employee,
  Employee,
  { rejectValue: string }
>("fetchDeleteEmployeeInfos", async (empInfo, thunkAPI) => {
  try {
    await axios.delete(`${API_URL}/${empInfo.id}/`);
    return empInfo;
  } catch {
    return thunkAPI.rejectWithValue("Failed to delete data");
  }
});