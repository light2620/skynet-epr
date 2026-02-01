import { createSlice } from "@reduxjs/toolkit";

export type Role = "admin" | "instructor" | "student";

type AuthState = {
  userId: string;
  role: Role;
};

const initialState: AuthState = {
  userId: "PUT_VALID_USER_ID_HERE",
  role: "admin",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setRole(state, action) {
      state.role = action.payload;
    },
    setUserId(state, action) {
      state.userId = action.payload;
    },
  },
});

export const { setRole, setUserId } = authSlice.actions;
export default authSlice.reducer;
