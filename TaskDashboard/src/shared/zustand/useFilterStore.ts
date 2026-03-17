import { create } from 'zustand';
import { FilterType } from '../types/Task.types';

interface FilterState {
  filter: FilterType;
  isRefreshing: boolean;
  setFilter: (filter: FilterType) => void;
  setRefreshing: (isRefreshing: boolean) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  filter: 'all',
  isRefreshing: false,
  setFilter: (filter) => set({ filter }),
  setRefreshing: (isRefreshing) => set({ isRefreshing }),
}));
