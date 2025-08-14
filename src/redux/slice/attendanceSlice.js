import { createSlice } from "@reduxjs/toolkit";
import {
  allAttendance,
  breakIn,
  breakOut,
  clockIn,
  clockOut,
} from "../action/attendance.action";

const initialState = {
  attendanceData: [],
  isLoading: false,
  isError: false,
};

export const attendanceSlice = createSlice({
  name: "attendance",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(clockIn.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(clockIn.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(clockIn.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(clockOut.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(clockOut.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(clockOut.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(breakIn.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(breakIn.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(breakIn.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(breakOut.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(breakOut.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(breakOut.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(allAttendance.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(allAttendance.fulfilled, (state, action) => {
        state.isLoading = false;
        state.attendanceData = action.payload.data;
      })
      .addCase(allAttendance.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default attendanceSlice.reducer;
