import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFetch } from "@/lib/api";

export const fetchInstructorDashboard = createAsyncThunk(
  "instructor/fetchDashboard",
  async () => {
    const res = await apiFetch("/api/instructor/dashboard");
    return res.json();
  }
);

const instructorSlice = createSlice({
  name: "instructor",
  initialState: {
    data: null as any,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInstructorDashboard.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInstructorDashboard.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      });
  },
});

export default instructorSlice.reducer;
