import { Model } from '@nozbe/watermelondb';
import { field, text, children, writer as action } from '@nozbe/watermelondb/decorators';

export default class Task extends Model {
  static table = 'tasks';
  static associations = {
    task_attachments: { type: 'has_many', foreignKey: 'task_id' },
  } as const;

  @text('remote_id') remoteId!: string;
  @text('title') title!: string;
  @field('completed') completed!: boolean;
  @field('user_id') userId!: number;
  @text('attachment_uri') attachmentUri?: string;
  @field('created_at') createdAt!: number;
  @field('updated_at') updatedAt!: number;

  @children('task_attachments') attachments!: any; // Replace with correct type later

  @action async toggleCompleted() {
    await this.update(task => {
      task.completed = !task.completed;
      task.updatedAt = Date.now();
    });
  }

  @action async attachPhoto(uri: string) {
    await this.update(task => {
      task.attachmentUri = uri;
      task.updatedAt = Date.now();
    });
  }
}
