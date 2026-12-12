import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  user: null,
};

const authSlices = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      ((state.token = null), (state.user = null));
    },
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
  },
});

export const { login, logout } = authSlices.actions;
export default authSlices.reducer