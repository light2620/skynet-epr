import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFetch } from "@/lib/api";

export interface AdminDashboardData {
  totalUsers: number;
  totalStudents: number;
  totalInstructors: number;
  totalEprs: number;
}

interface AdminState {
  data: AdminDashboardData | null;
  loading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchAdminDashboard = createAsyncThunk(
  "admin/fetchDashboard",
  async () => {
    return apiFetch("/api/admin/dashboard");
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboard.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAdminDashboard.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load dashboard";
      });
  },
});

export default adminSlice.reducer;
