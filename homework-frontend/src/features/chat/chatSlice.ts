import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"
import { RootState } from "../../store"

const API_BASE = "http://localhost:3001"

export const fetchChats = createAsyncThunk(
  "chat/fetchChats",
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as RootState
    const token = state.user.token
    try {
      const response = await axios.get(`${API_BASE}/chats`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      console.log("Fetch chats response:", response.data)
      return Array.isArray(response.data) ? response.data : []
    } catch (error: any) {
      console.error(
        "Fetch chats error:",
        error.response?.status || error.message,
      )
      return rejectWithValue(error.response?.status || "Network error")
    }
  },
)

export const sendChat = createAsyncThunk(
  "chat/sendChat",
  async (body: string, { getState, rejectWithValue }) => {
    const state = getState() as RootState
    const token = state.user.token
    const username = state.user.name || "User"
    try {
      const response = await axios.post(
        `${API_BASE}/chats`,
        { body },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      console.log("Send chat response:", response.data)
      // Возвращаем данные для локального добавления
      return { body, username }
    } catch (error: any) {
      console.error("Send chat error:", error.response?.status || error.message)
      return rejectWithValue(error.response?.status || "Network error")
    }
  },
)

interface ChatMessage {
  username: string
  body: string
}

interface ChatState {
  messages: ChatMessage[]
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: ChatState = {
  messages: [],
  status: "idle",
  error: null,
}

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchChats.pending, state => {
        state.status = "loading"
      })
      .addCase(fetchChats.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.messages = action.payload
        state.error = null
      })
      .addCase(fetchChats.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(sendChat.pending, state => {})
      .addCase(sendChat.fulfilled, (state, action) => {
        state.status = "succeeded"
        if (action.payload) {
          state.messages = [
            ...state.messages,
            { username: action.payload.username, body: action.payload.body },
          ]
        }
        state.error = null
      })
      .addCase(sendChat.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
  },
})

export default chatSlice.reducer
