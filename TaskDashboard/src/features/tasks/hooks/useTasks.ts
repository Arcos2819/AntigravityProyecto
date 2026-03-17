import { useEffect, useState } from 'react';
import { taskRepository } from '../../../core/repositories/TaskRepository';
import Task from '../../../core/models/Task';
import { useFilterStore } from '../../../shared/zustand/useFilterStore';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const filter = useFilterStore(state => state.filter);

  useEffect(() => {
    let subscription: any;
    
    const setupStatus = async () => {
      const observable = await taskRepository.observeTasks(filter);
      subscription = observable.subscribe((newTasks) => {
        setTasks(newTasks);
      });
    };

    setupStatus();
    
    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, [filter]);

  return tasks;
};
