import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFetch } from "@/lib/api";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student" | "instructor";
  created_at: string;
}

interface AdminUsersState {
  users: AdminUser[];
  loading: boolean;
}

const initialState: AdminUsersState = {
  users: [],
  loading: false,
};

export const fetchAdminUsers = createAsyncThunk(
  "adminUsers/fetch",
  async ({
    role,
    search,
  }: {
    role: string;
    search: string;
  }) => {
    const params = new URLSearchParams();
    if (role) params.append("role", role);
    if (search) params.append("search", search);

    return apiFetch(`/api/admin/user?${params.toString()}`);
  }
);

const adminUsersSlice = createSlice({
  name: "adminUsers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAdminUsers.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default adminUsersSlice.reducer;
