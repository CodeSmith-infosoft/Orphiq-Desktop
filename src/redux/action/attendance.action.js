import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosClient } from "../api";

export const clockIn = createAsyncThunk("attendance", async () => {
  const res = await axiosClient.post(`/attendance/clockin`);
  return res?.data;
});

export const clockOut = createAsyncThunk("clockOut", async () => {
  const res = await axiosClient.post(`/attendance/clockout`);
  return res?.data;
});

export const breakIn = createAsyncThunk("breakIn", async () => {
  const res = await axiosClient.post(`/attendance/breakin`);
  return res?.data;
});

export const breakOut = createAsyncThunk("breakOut", async () => {
  const res = await axiosClient.post(`/attendance/breakout`);
  return res?.data;
});

export const allAttendance = createAsyncThunk("allAttendance", async (id) => {
  const res = await axiosClient.get(`/attendance/all/${id}`);
  return res?.data;
});
