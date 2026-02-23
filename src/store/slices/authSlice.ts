import { createSlice } from '@reduxjs/toolkit';

// demo user and passwrod
const validUser = {
  username: 'user123',
  password: 'password123',
};

const initialState = {
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;

      if (
        username === validUser.username &&
        password === validUser.password
      ) {
        state.isLoggedIn = true;
      }
    },

    logout: (state) => {
      state.isLoggedIn = false;
    },

    setLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const { login, logout, setLoggedIn } = authSlice.actions;
export default authSlice.reducer;


// validation fun
export const validateCredentials = (username: string, password: string) => {
  return (
    username === validUser.username &&
    password === validUser.password
  );
};