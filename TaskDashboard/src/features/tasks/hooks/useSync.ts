import { useDispatch, useSelector } from 'react-redux';
import { fetchAndSyncTasks } from '@/features/tasks/store/tasksSlice';
import { selectSyncStatus } from '@/features/tasks/store/tasksSelectors';
import { AppDispatch } from '@/shared/store/store';
import { useFilterStore } from '@/shared/zustand/useFilterStore';

export const useSync = () => {
  const dispatch = useDispatch<AppDispatch>();
  const syncStatus = useSelector(selectSyncStatus);
  const setRefreshing = useFilterStore(state => state.setRefreshing);

  const startSync = async () => {
    setRefreshing(true);
    await dispatch(fetchAndSyncTasks());
    setRefreshing(false);
  };

  return {
    syncStatus,
    startSync,
  };
};
