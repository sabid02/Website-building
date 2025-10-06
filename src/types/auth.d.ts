// src/store/slices/authSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";

interface User {
  id: number;
  username: string;
  email: string;
}

interface AuthState {
  user: User | null;
  access: string | null;
  refresh: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  access: null,
  refresh: null,
  loading: false,
  error: null,
};

// Thunks
export const registerUser = createAsyncThunk(
  "auth/register",
  async (
    data: { username: string; email: string; password: string },
    thunkAPI
  ) => {
    try {
      const res = await api.post("/auth/register/", data);
      return res.data;
    } catch (err: unknown) {
      interface ErrorWithResponse {
        response?: {
          data?: unknown;
        };
      }
      if (
        err &&
        typeof err === "object" &&
        "response" in err &&
        (err as ErrorWithResponse).response &&
        typeof (err as ErrorWithResponse).response?.data !== "undefined"
      ) {
        return thunkAPI.rejectWithValue(
          (err as { response: { data: string } }).response.data
        );
      }
      return thunkAPI.rejectWithValue("Registration failed");
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data: { username: string; password: string }, thunkAPI) => {
    try {
      const res = await api.post("/auth/login/", data);
      // backend should return access/refresh
      return res.data;
    } catch (err: unknown) {
      interface ErrorWithResponse {
        response?: {
          data?: unknown;
        };
      }
      if (
        err &&
        typeof err === "object" &&
        "response" in err &&
        (err as ErrorWithResponse).response &&
        typeof (err as ErrorWithResponse).response?.data !== "undefined"
      ) {
        return thunkAPI.rejectWithValue(
          (err as { response: { data: string } }).response.data
        );
      }
      return thunkAPI.rejectWithValue("Login failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.access = null;
      state.refresh = null;
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.access = action.payload.access;
        state.refresh = action.payload.refresh;
        localStorage.setItem("access", action.payload.access);
        localStorage.setItem("refresh", action.payload.refresh);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
