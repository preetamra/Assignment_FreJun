import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CALL_LOG_STORAGE_KEY = 'call_logs';

// Thunk to load call logs from AsyncStorage when the app starts
export const loadCallLogs = createAsyncThunk(
  'callLog/loadCallLogs',
  async (_, { rejectWithValue }) => {
    try {
      const jsonValue = await AsyncStorage.getItem(CALL_LOG_STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.error('Failed to load call logs from storage', e);
      return rejectWithValue('Failed to load logs');
    }
  }
);

const callLogSlice = createSlice({
  name: 'callLog',
  initialState: {
    logs: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  },
  reducers: {
    /**
     * Action to add a new call log. It prepends the new log and persists to storage.
     */
    addCallLog(state, action) {
      // payload: { id, name, number, type, timestamp, duration }
      const newLog = action.payload;
      state.logs.unshift(newLog); // Add new log to the beginning

      // Persist the updated logs to AsyncStorage
      try {
        const jsonValue = JSON.stringify(state.logs);
        AsyncStorage.setItem(CALL_LOG_STORAGE_KEY, jsonValue);
      } catch (e) {
        console.error('Failed to save call log to storage', e);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCallLogs.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadCallLogs.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.logs = action.payload;
      })
      .addCase(loadCallLogs.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export const { addCallLog } = callLogSlice.actions;
export default callLogSlice.reducer;