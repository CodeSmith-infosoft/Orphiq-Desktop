import { createSlice } from "@reduxjs/toolkit";
import {
  authGetUser,
  authLogin,
  authRegister,
  authUser,
} from "../action/auth.action";

const initialState = {
  data: JSON.parse(localStorage.getItem("user")) || null,
  users: [],
  isLoading: false,
  isError: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(authLogin.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(authLogin.fulfilled, (state, action) => {
        localStorage.setItem("token", action.payload.data.token);
        localStorage.setItem("user", JSON.stringify(action.payload.data.user));
        state.isLoading = false;
        state.data = action.payload.data.user;
      })
      .addCase(authLogin.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })
      .addCase(authRegister.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(authRegister.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(authRegister.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })
      .addCase(authUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(authUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(authUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })
      .addCase(authGetUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(authGetUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
      })
      .addCase(authGetUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      });
  },
});

export default authSlice.reducer;
