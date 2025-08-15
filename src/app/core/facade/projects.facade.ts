import { Injectable, effect, inject } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { ProjectStoreService } from '../store/project.store.service';
import { ProjectWsMockService } from '../services/project-ws-mock.service';
import { IProject, ProjectStatus } from '../../shared/models/project.interface';
import { genId } from '../../shared/utility/genId';
import { PROJECTS_MOCK } from '../mocks/projects.mocks';

const LS_PROJECTS = 'projects:v1';


@Injectable({ providedIn: 'root' })
export class ProjectsFacade {
  private readonly ls = inject(LocalStorageService);
  private readonly store = inject(ProjectStoreService);
  private readonly ws = inject(ProjectWsMockService);

  public init(): void {
    const saved = this.ls.getItem<IProject[]>(LS_PROJECTS, []);
    (this.store as any).hydrate?.(saved.length ? saved : PROJECTS_MOCK);

    let h: any;
    effect(() => {
      const snap = (this.store as any).projects?.() ?? [];
      clearTimeout(h);
      h = setTimeout(() => this.ls.setItem(LS_PROJECTS, snap), 150);
    });

    this.ws.start();
    this.ws.stream$.subscribe(ev => {
      if (ev.type === 'add') {
        const project: IProject = { id: genId(), ...ev.payload };
        (this.store as any).addProject?.(project);
      }
      if (ev.type === 'status') {
        (this.store as any).updateStatus?.(ev.id, ev.status as ProjectStatus);
      }
    });
  }

  public projects(): IProject[] {
    return (this.store as any).filteredProjects?.() ?? (this.store as any).projects?.() ?? [];
  }
  public all(): IProject[] {
    return (this.store as any).projects?.() ?? this.projects();
  }
  public byId(id: string): IProject | undefined {
    return (this.store as any).getById?.(id);
  }
  public setSearch(query: string): void {
    (this.store as any).setSearchQuery?.(query ?? '');
  }
  public setStatusFilter(status: IProject['status'] | 'All'): void {
    (this.store as any).setStatusFilter?.(status);
  }
  public addProject(dto: Omit<IProject, 'id'>): void {
    const project: IProject = { id: genId(), ...dto };
    (this.store as any).addProject?.(project);
  }
}
