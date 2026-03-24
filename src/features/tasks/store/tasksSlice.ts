import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { todosApi } from '../../../shared/api/todosApi';
import { taskRepository } from '../../../core/repositories/TaskRepository';

interface TasksState {
  syncStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  lastSyncAt: number | null;
  error: string | null;
}

const initialState: TasksState = {
  syncStatus: 'idle',
  lastSyncAt: null,
  error: null,
};

export const fetchAndSyncTasks = createAsyncThunk(
  'tasks/fetchAndSync',
  async (_, { rejectWithValue }) => {
    try {
      const response = await todosApi.getTodos();
      await taskRepository.createOrUpdateFromApi(response.todos);
      return Date.now();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAndSyncTasks.pending, (state) => {
        state.syncStatus = 'loading';
      })
      .addCase(fetchAndSyncTasks.fulfilled, (state, action: PayloadAction<number>) => {
        state.syncStatus = 'succeeded';
        state.lastSyncAt = action.payload;
        state.error = null;
      })
      .addCase(fetchAndSyncTasks.rejected, (state, action) => {
        state.syncStatus = 'failed';
        state.error = action.payload as string;
      });
  },
});

export default tasksSlice.reducer;
