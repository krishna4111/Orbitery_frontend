import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  isAuthenticated: false,
  user: {},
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
  },
});

export const { singUp, login } = authSlice.actions;
export default authSlice.reducer;
