import { Injectable, effect, inject, Signal, computed } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { TaskStoreService } from '../store/task.store.service';
import { KanbanColumnVM } from '../../shared/models/kanban.interface';
import { ITask, TaskStatus } from '../../shared/models/task.interface';
import { TASKS_MOCK } from '../mocks/tasks.mocks';
import { TasksWsMockService } from '../services/tasks-ws-mock.service';

const LS_TASKS = 'tasks:v1';

@Injectable({ providedIn: 'root' })
export class TasksFacade {
  private readonly ls = inject(LocalStorageService);
  private readonly ws = inject(TasksWsMockService);
  private readonly repo = inject(TaskStoreService);

  public init(): void {
    const saved = this.ls.getItem<ITask[]>(LS_TASKS, []);
    this.repo.hydrate(saved.length ? saved : TASKS_MOCK);

    let idTimeout = 0;
    effect(() => {
      const snap = this.repo.tasks();
      clearTimeout(idTimeout);
      idTimeout = setTimeout(() => this.ls.setItem(LS_TASKS, snap), 150);
    });

    this.ws.start();
    this.ws.stream$.subscribe(ev => {
      if (ev.type === 'add') this.repo.addTask({ projectId: ev.projectId, title: ev.title, status: 'todo' });
      if (ev.type === 'move') this.repo.moveTask(ev.id, ev.status);
    });
  }

  public columns(projectId: () => string): ReadonlyArray<KanbanColumnVM> {
    return this.repo.kanbanColumns(projectId);
  }
  public addQuick(projectId: string, title: string): void { this.repo.addQuick(projectId, title); }
  public moveTask(id: string, status: TaskStatus): void { this.repo.moveTask(id, status); }
  public removeTask(id: string): void { this.repo.removeTask(id); }
  public countByProject(projectId: string): Signal<number> {
    return computed(() => this.repo.selectByProject(projectId)().length);
  }
}
