import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../shared/state/themeSlice";
import { authSlice } from "../features/auth/state/auth/authSlice";

export let store = configureStore({
  reducer: {
    theme: themeReducer,
    auth: authSlice.reducer,
  },
});
