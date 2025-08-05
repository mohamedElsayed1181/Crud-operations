import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  name: string;
  email: string;
  password: string;
  role: string;
}

interface AuthState {
  currentUser: string | null;
  users: User[]; 
}

const initialState: AuthState = {
  currentUser: null,
  users: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    registerUser: (
      state,
      action: PayloadAction<{ name: string; email: string; password: string }>
    ) => {
      const newUser: User = {
        ...action.payload,
        role: action.payload.email === "admin@mohamed.com" ? "admin" : "user",
      };

      state.users.push(newUser);
      state.currentUser = newUser.name;
    },

    loginUser: (
      state,
      action: PayloadAction<{ email: string; password: string }>
    ) => {
      const found = state.users.find(
        (u) =>
          u.email === action.payload.email &&
          u.password === action.payload.password
      );

      if (found) {
        state.currentUser = found.name;
      } else {
        throw new Error("Invalid credentials");
      }
    },

    logoutUser: (state) => {
      state.currentUser = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;
