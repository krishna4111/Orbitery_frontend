import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  isAuthenticated: false,
  user: null,
};

//Signup , login
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signUp: (state, action) => {
      state.isLoading = false;
    },

    login: (state, action) => {
      state.isAuthenticated = true;
      state.isLoading = false;
    },

    authenticated: (state, action) => {
      console.log("action ==>", action);
      state.isLoading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
});

export const { singUp, login, authenticated } = authSlice.actions;
export default authSlice.reducer;
