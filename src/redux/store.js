import { configureStore } from "@reduxjs/toolkit";
import attendanceReducer from "./slice/attendanceSlice";
import authReducer from "./slice/authSlice";
import { loggerMiddleware } from "./loggerMiddleware";

export const store = configureStore({
  reducer: {
    attendance: attendanceReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});
