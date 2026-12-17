import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  initialized: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.user = action.payload.user ?? state.user;
      state.accessToken = action.payload.accessToken ?? state.accessToken;
      state.initialized = true;
    },
    setUser(state, action) {
      state.user = action.payload;
      state.initialized = true;
    },
    clearAuth(state) {
      state.user = null;
      state.accessToken = null;
      state.initialized = true;
    },
    setInitialized(state, action) {
      state.initialized = action.payload;
    },
  },
});

export const { setCredentials, setUser, clearAuth, setInitialized } =
  authSlice.actions;
export default authSlice.reducer;
