import tasksReducer, { fetchAndSyncTasks } from '../src/features/tasks/store/tasksSlice';

describe('tasksSlice', () => {
  const initialState = {
    syncStatus: 'idle' as const,
    lastSyncAt: null,
    error: null,
  };

  it('should set syncStatus to loading on fetchAndSyncTasks.pending', () => {
    const action = { type: fetchAndSyncTasks.pending.type };
    const state = tasksReducer(initialState, action as any);
    expect(state.syncStatus).toBe('loading');
  });

  it('should populate sync info on fetchAndSyncTasks.fulfilled', () => {
    const timestamp = Date.now();
    const action = { type: fetchAndSyncTasks.fulfilled.type, payload: timestamp };
    const state = tasksReducer(initialState, action as any);
    expect(state.syncStatus).toBe('succeeded');
    expect(state.lastSyncAt).toBe(timestamp);
  });
});
