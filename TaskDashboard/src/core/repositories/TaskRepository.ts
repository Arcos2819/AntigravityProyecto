import { Q } from '@nozbe/watermelondb';
import { database } from '@/core/database';
import Task from '@/core/models/Task';

export class TaskRepository {
  private collection = database.get<Task>('tasks');

  async getAllTasks() {
    return this.collection.query().fetch();
  }

  async observeTasks(filter: 'all' | 'completed' | 'pending' = 'all') {
    let query = this.collection.query();
    
    if (filter === 'completed') {
      query = query.extend(Q.where('completed', true));
    } else if (filter === 'pending') {
      query = query.extend(Q.where('completed', false));
    }
    
    return query.observe();
  }

  async findByRemoteId(remoteId: string) {
    const tasks = await this.collection.query(Q.where('remote_id', remoteId)).fetch();
    return tasks.length > 0 ? tasks[0] : null;
  }

  async createOrUpdateFromApi(apiTasks: any[]) {
    await database.write(async () => {
      const tasksToCreate: any[] = [];
      const tasksToUpdate: any[] = [];

      for (const apiTask of apiTasks) {
        const existingTask = await this.findByRemoteId(apiTask.id.toString());
        
        if (existingTask) {
          tasksToUpdate.push(
            existingTask.prepareUpdate(task => {
              task.title = apiTask.todo;
              task.completed = apiTask.completed;
              task.userId = apiTask.userId;
              task.updatedAt = Date.now();
            })
          );
        } else {
          tasksToCreate.push(
            this.collection.prepareCreate(task => {
              task.remoteId = apiTask.id.toString();
              task.title = apiTask.todo;
              task.completed = apiTask.completed;
              task.userId = apiTask.userId;
              task.createdAt = Date.now();
              task.updatedAt = Date.now();
            })
          );
        }
      }

      await database.batch(...tasksToCreate, ...tasksToUpdate);
    });
  }

  async toggleTask(id: string) {
    const task = await this.collection.find(id);
    await task.toggleCompleted();
  }

  async updateAttachment(id: string, uri: string) {
    const task = await this.collection.find(id);
    await task.attachPhoto(uri);
  }
}

export const taskRepository = new TaskRepository();
