import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import adminReducer from "./adminSlice";
import instructorReducer from "./instructorSlice";
import adminUsersReducer from "./adminUsersSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    instructor: instructorReducer,
    adminUsers: adminUsersReducer,

  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
