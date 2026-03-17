import { RootState } from '../../../shared/store/store';

export const selectSyncStatus = (state: RootState) => state.tasks.syncStatus;
export const selectLastSyncAt = (state: RootState) => state.tasks.lastSyncAt;
export const selectSyncError = (state: RootState) => state.tasks.error;
