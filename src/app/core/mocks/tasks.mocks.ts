import { ITask } from '../../shared/models/task.interface';
export const TASKS_MOCK: ITask[] = [
  { id: 't1', projectId: '1', title: 'Spec',  status: 'todo' },
  { id: 't2', projectId: '1', title: 'UI',    status: 'in-progress' },
  { id: 't3', projectId: '1', title: 'Tests', status: 'done' },
];
