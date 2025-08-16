import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../../store';

const API_BASE = 'http://localhost:3001';

export const fetchChats = createAsyncThunk('chat/fetchChats', async (_, { getState, rejectWithValue }) => {
  const state = getState() as RootState;
  const token = state.user.token;
  try {
    const response = await axios.get(`${API_BASE}/chats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response.status);
  }
});

export const sendChat = createAsyncThunk(
  'chat/sendChat',
  async (body: string, { getState, rejectWithValue }) => {
    const state = getState() as RootState;
    const token = state.user.token;
    try {
      const response = await axios.post(
        `${API_BASE}/chats`,
        { body },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response.status);
    }
  }
);

interface ChatMessage {
  username: string;
  body: string;
}

interface ChatState {
  messages: ChatMessage[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ChatState = {
  messages: [],
  status: 'idle',
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchChats.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchChats.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.messages = action.payload;
      })
      .addCase(fetchChats.rejected, (state) => {
        state.status = 'failed';
        state.error = 'Failed to fetch chats';
      })
      .addCase(sendChat.fulfilled, (state, action) => {
        state.messages.push({
          username: '',
          body: '',
        });
      });
  },
});

export default chatSlice.reducer;