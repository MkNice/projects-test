import { computed, effect, Injectable, signal } from '@angular/core';
import { IProject, ProjectStatus } from '../../shared/models/project.interface';

@Injectable({
  providedIn: 'root'
})
export class ProjectStoreService {
  private readonly _projects = signal<IProject[]>([
    {
      id: 1,
      name: 'Website Redesign',
      owner: 'Alice Smith',
      deadline: '2025-10-15',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Mobile App',
      owner: 'Mark Lee',
      deadline: '2025-08-30',
      status: 'Completed'
    },
    {
      id: 3,
      name: 'Landing Page',
      owner: 'John Doe',
      deadline: '2025-09-30',
      status: 'Archived'
    }
  ]);

  private readonly _searchQuery = signal<string>('');
  private readonly _statusFilter = signal<ProjectStatus | 'All'>('All');

  public readonly projects = computed<IProject[]>(() => this._projects());

  public readonly filteredProjects = computed<IProject[]>(() => {
    const query = this._searchQuery().toLowerCase();
    const status = this._statusFilter();
    return this._projects().filter((project: IProject) => {
      const matchesQuery =
        project.name.toLowerCase().includes(query) ||
        project.owner.toLowerCase().includes(query);

      const matchesStatus =
        status === 'All' ? true : project.status === status;

      return matchesQuery && matchesStatus;
    });
  });


  // private readonly _logEffect = effect(() => {
  //   console.log('Filtered projects updated:', this.filteredProjects());
  // });

  public addProject(project: IProject): void {
    this._projects.update((projects: IProject[]) => [
      ...projects,
      { ...project, id: Date.now() }
    ]);
  }

  public removeProject(id: number): void {
    this._projects.update((projects: IProject[]) =>
      projects.filter((proj: IProject) => proj.id !== id)
    );
  }

  public updateStatus(id: number, status: ProjectStatus): void {
    this._projects.update((projects: IProject[]) =>
      projects.map((proj: IProject) =>
        proj.id === id ? { ...proj, status } : proj
      )
    );
  }

  public setSearchQuery(query: string): void {
    this._searchQuery.set(query);
  }

  public setStatusFilter(status: ProjectStatus | 'All'): void {
    this._statusFilter.set(status);
  }
  public getById(id: string): IProject {
    return this._projects().find(p => String(p.id) === id) as IProject;
  }
}
