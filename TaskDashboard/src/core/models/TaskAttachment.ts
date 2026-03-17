import { Model } from '@nozbe/watermelondb';
import { field, text, relation } from '@nozbe/watermelondb/decorators';

export default class TaskAttachment extends Model {
  static table = 'task_attachments';
  static associations = {
    tasks: { type: 'belongs_to', key: 'task_id' },
  } as const;

  @text('task_id') taskId!: string;
  @text('uri') uri!: string;
  @text('file_name') fileName?: string;
  @field('created_at') createdAt!: number;

  @relation('tasks', 'task_id') task!: any;
}
