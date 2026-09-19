import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  isAuthenticated: false,
  isInitialized: false,
  user: null,
};

//Signup , login
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authenticated: (state, action) => {
      state.isLoading = false;
      state.isInitialized = true;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    unauthenticated: (state) => {
      state.isLoading = false;
      state.isInitialized = true;
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { singUp, login, authenticated, unauthenticated } =
  authSlice.actions;
export default authSlice.reducer;
