import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosClient } from "../api";

export const authLogin = createAsyncThunk("auth", async (data) => {
  const res = await axiosClient.post(`/auth/login`, data);
  return res?.data;
});

export const authRegister = createAsyncThunk("register", async (data) => {
  const res = await axiosClient.post(`/auth/register`, data);
  return res?.data;
});

export const authUser = createAsyncThunk("user", async ({ id, ...data }) => {
  const res = await axiosClient.post(`/auth/updateUser/${id}`, data);
  return res?.data;
});
export const authGetUser = createAsyncThunk("getUser", async (data) => {
  const res = await axiosClient.get(`/auth/allUsers`, data);
  return res?.data;
});
