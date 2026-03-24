import { ApiResponse } from '../types/Api.types';

const BASE_URL = 'https://dummyjson.com';

export const todosApi = {
  getTodos: async (limit = 30, skip = 0): Promise<ApiResponse> => {
    const response = await fetch(`${BASE_URL}/todos?limit=${limit}&skip=${skip}`);
    if (!response.ok) {
      throw new Error('Failed to fetch todos');
    }
    return response.json();
  },
};
