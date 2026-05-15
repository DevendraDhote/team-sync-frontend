import { createSlice } from "@reduxjs/toolkit";
import { getCurrentEmployee, loginEmployee } from "./authAction";

export let authSlice = createSlice({
  name: "auth",
  initialState: {
    employee: null,
    isLoading: false,
  },
  reducers: {
    removeEmployee: (state) => {
      state.employee = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })
      .addCase(loginEmployee.rejected, (state) => {
        state.employee = null;
        state.isLoading = false;
      })
      .addCase(getCurrentEmployee.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(getCurrentEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })

      .addCase(getCurrentEmployee.rejected, (state) => {
        state.employee = null;
        state.isLoading = false;
      });
  },
});

export let { removeEmployee } = authSlice.actions;
