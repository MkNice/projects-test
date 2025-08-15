import { Injectable, computed, effect, signal, Signal } from '@angular/core';
import { ITask, TaskStatus } from '../../shared/models/task.interface';
import { KanbanColumnVM } from '../../shared/models/kanban.interface';

@Injectable({ providedIn: 'root' })
export class TaskStoreService {
  private readonly _tasks = signal<ITask[]>([
    { id: 't1', projectId: '1', title: 'Spec',  status: 'todo' },
    { id: 't2', projectId: '1', title: 'UI',    status: 'in-progress' },
    { id: 't3', projectId: '1', title: 'Tests', status: 'done' },
  ]);

  public readonly columnDefs: ReadonlyArray<{ id: string; title: string; status: TaskStatus }> = [
    { id: 'todo',         title: 'To Do',       status: 'todo' },
    { id: 'in-progress',  title: 'In Progress', status: 'in-progress' },
    { id: 'done',         title: 'Done',        status: 'done' },
  ] as const;

  public kanbanColumns(projectId: () => string): ReadonlyArray<KanbanColumnVM> {
    const all = computed<ITask[]>(() =>
      this._tasks().filter(t => t.projectId === projectId())
    );
    return this.columnDefs.map(def => ({
      ...def,
      items: computed(() => all().filter(t => t.status === def.status)),
    }));
  }

  public addTask(task: Omit<ITask, 'id'>): void {
    const id: string = crypto.randomUUID();
    this._tasks.update(list => [...list, { ...task, id }]);
  }

  public addQuick(projectId: string, title: string): void {
    const value: string = title.trim();
    if (!value) return;
    this.addTask({ projectId, title: value, status: 'todo' });
  }

  public moveTask(id: string, status: TaskStatus): void {
    this._tasks.update(list => list.map(t => (t.id === id ? { ...t, status } : t)));
  }

  public removeTask(id: string): void {
    this._tasks.update(list => list.filter(t => t.id !== id));
  }

  private readonly _log = effect(() => {
    console.debug('Tasks:', this._tasks());
  });
}
