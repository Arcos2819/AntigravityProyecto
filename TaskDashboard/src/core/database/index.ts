import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import { migrations } from './migrations';
import Task from '../models/Task';
import TaskAttachment from '../models/TaskAttachment';

const adapter = new SQLiteAdapter({
  schema,
  migrations,
  // (Optional) Text encoding (default: 'utf8')
  // (Optional) Performance tracing (default: false)
  // jsi: true, // (Experimental) Use new JSI interface
  onSetUpError: error => {
    // Database failed to load -- reprovision the app or alert the user
  }
});

export const database = new Database({
  adapter,
  modelClasses: [Task, TaskAttachment],
});
