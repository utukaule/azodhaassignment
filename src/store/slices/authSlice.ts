// store/slices/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// demo user credentials
const validUser = {
  username: 'user123',
  password: 'password123',
};

// define state type
export interface AuthState {
  isLoggedIn: boolean;
}

const initialState: AuthState = {
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ username: string; password: string }>) => {
      const { username, password } = action.payload;

      if (username === validUser.username && password === validUser.password) {
        state.isLoggedIn = true;
      }
    },
    logout: (state) => {
      state.isLoggedIn = false;
    },
    setLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const { login, logout, setLoggedIn } = authSlice.actions;
export default authSlice.reducer;

// validation function
export const validateCredentials = (username: string, password: string): boolean =>
  username === validUser.username && password === validUser.password;