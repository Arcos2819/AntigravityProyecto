import { todosApi } from '@/shared/api/todosApi';
import { taskRepository } from '@/core/repositories/TaskRepository';

export class SyncService {
  static async syncTasks() {
    try {
      const response = await todosApi.getTodos();
      await taskRepository.createOrUpdateFromApi(response.todos);
      return { success: true, timestamp: Date.now() };
    } catch (error) {
      console.error('Sync failed:', error);
      throw error;
    }
  }
}
