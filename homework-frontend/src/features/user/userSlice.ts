import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

const API_BASE = "http://localhost:3001"

export const registerUser = createAsyncThunk(
  "user/registerUser",
  async (
    { name, password }: { name: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await axios.post(`${API_BASE}/register`, {
        username: name,
        password,
      })
      console.log("Register response:", response.data)
      return response.data
    } catch (error: any) {
      console.error(
        "Register error:",
        error.response?.data?.message || error.message,
      )
      return rejectWithValue(
        error.response?.data?.message || "Ошибка регистрации",
      )
    }
  },
)

export const loginUser = createAsyncThunk(
  "user/loginUser",
  async (
    { name, password }: { name: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await axios.post(`${API_BASE}/login`, {
        username: name,
        password,
      })
      console.log("Login response:", response.data)
      return response.data
    } catch (error: any) {
      console.error(
        "Login error:",
        error.response?.data?.message || error.message,
      )
      return rejectWithValue(error.response?.data?.message || "Ошибка входа")
    }
  },
)

interface UserState {
  token: string | null
  name: string | null
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const savedUser = localStorage.getItem("user")

const initialState: UserState = savedUser
  ? { ...JSON.parse(savedUser), status: "idle", error: null }
  : { token: null, name: null, status: "idle", error: null }

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: state => {
      state.token = null
      state.name = null
      localStorage.removeItem("user")
    },
  },
  extraReducers: builder => {
    builder
      .addCase(registerUser.pending, state => {
        state.status = "loading"
      })
      .addCase(registerUser.fulfilled, state => {
        state.status = "succeeded"
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(loginUser.pending, state => {
        state.status = "loading"
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.token = action.payload.token
        state.name = action.meta.arg.name

        localStorage.setItem(
          "user",
          JSON.stringify({ token: state.token, name: state.name }),
        )
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
  },
})

export const { logout } = userSlice.actions
export default userSlice.reducer
