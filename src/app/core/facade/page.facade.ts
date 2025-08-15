import { Injectable, Signal } from '@angular/core';
import { KanbanColumnVM } from '../../shared/models/kanban.interface';
import { IProject } from '../../shared/models/project.interface';
import { TaskStatus } from '../../shared/models/task.interface';
import { ProjectsFacade } from './projects.facade';
import { TasksFacade } from './tasks.facade';

@Injectable({
  providedIn: 'root'
})
export class PageFacade {
  constructor(
    private readonly projects: ProjectsFacade,
    private readonly tasks: TasksFacade
  ) { }

  public init(): void {
    this.projects.init();
    this.tasks.init();
  }

  public list(): IProject[] { return this.projects.projects(); }
  public all(): IProject[] { return this.projects.all(); }
  public byId(id: string): IProject | undefined { return this.projects.byId(id); }
  public setSearch(q: string): void { this.projects.setSearch(q); }
  public setStatus(s: IProject['status'] | 'All'): void { this.projects.setStatusFilter(s); }
  public addProject(dto: Omit<IProject, 'id'>): void { this.projects.addProject(dto); }

  public columns(projectId: () => string): ReadonlyArray<KanbanColumnVM> {
    return this.tasks.columns(projectId);
  }
  public addTaskQuick(pid: string, title: string): void { this.tasks.addQuick(pid, title); }
  public moveTask(id: string, status: TaskStatus): void { this.tasks.moveTask(id, status); }
  public removeTask(id: string): void { this.tasks.removeTask(id); }
  public taskCount(pid: string): Signal<number> { return this.tasks.countByProject(pid); }

  public projectCard(id: string) {
    return {
      project: this.byId(id),
      totalTasks: this.taskCount(id),
    };
  }
}
