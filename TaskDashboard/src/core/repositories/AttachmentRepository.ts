import { database } from '../database';
import TaskAttachment from '../models/TaskAttachment';

export class AttachmentRepository {
  private collection = database.get<TaskAttachment>('task_attachments');

  async createAttachment(taskId: string, uri: string, fileName?: string) {
    await database.write(async () => {
      await this.collection.create(attachment => {
        attachment.taskId = taskId;
        attachment.uri = uri;
        attachment.fileName = fileName;
        attachment.createdAt = Date.now();
      });
    });
  }

  async getAttachmentsForTask(taskId: string) {
    // Note: Can also use association from Task model
    return this.collection.query().fetch();
  }
}

export const attachmentRepository = new AttachmentRepository();
