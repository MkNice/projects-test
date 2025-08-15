import { Injectable, Signal, computed, signal } from '@angular/core';
import { ITask, TaskStatus } from '../../shared/models/task.interface';

@Injectable({ providedIn: 'root' })
export class TaskStoreService {
  private readonly _tasks = signal<ITask[]>([]);

  public readonly tasks: Signal<ITask[]> = computed(() => this._tasks());

  public hydrate(list: ITask[]): void {
    this._tasks.set(list);
  }

  public snapshot(): ITask[] {
    return this._tasks();
  }
  public selectByProject = (projectId: string) =>
    computed<ITask[]>(() => this._tasks().filter(t => t.projectId === projectId));

  public kanbanColumns(projectId: () => string) {
    const defs = [
      { id: 'todo',        title: 'To Do',       status: 'todo' as const },
      { id: 'in-progress', title: 'In Progress', status: 'in-progress' as const },
      { id: 'done',        title: 'Done',        status: 'done' as const },
    ] as const;

    const all = computed(() => this._tasks().filter(t => t.projectId === projectId()));
    return defs.map(def => ({
      ...def,
      items: computed(() => all().filter(t => t.status === def.status)),
    }));
  }

  public addTask(task: Omit<ITask, 'id'>): void {
    const id = (crypto as any).randomUUID?.() ?? Math.random().toString(36).slice(2);
    this._tasks.update(list => [...list, { ...task, id }]);
  }

  public addQuick(projectId: string, title: string): void {
    const v = title.trim(); if (!v) return;
    this.addTask({ projectId, title: v, status: 'todo' });
  }

  public moveTask(id: string, status: TaskStatus): void {
    this._tasks.update(list => list.map(t => (t.id === id ? { ...t, status } : t)));
  }

  public removeTask(id: string): void {
    this._tasks.update(list => list.filter(t => t.id !== id));
  }
}
