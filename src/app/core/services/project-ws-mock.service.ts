import { Injectable, OnDestroy, inject } from '@angular/core';
import { interval, map, Subject, Subscription } from 'rxjs';
import { IProject, ProjectStatus } from '../../shared/models/project.interface';
import { ProjectStoreService } from '../store/project.store.service';

export type ProjectRtEvent =
  | { type: 'add'; payload: Omit<IProject, 'id'> }
  | { type: 'status'; id: string; status: ProjectStatus };

@Injectable({ providedIn: 'root' })
export class ProjectWsMockService implements OnDestroy {
  private readonly store = inject(ProjectStoreService);
  private readonly bus = new Subject<ProjectRtEvent>();
  readonly stream$ = this.bus.asObservable();
  private sub?: Subscription;

  start(): void {
    this.sub = interval(5000).pipe(map(() => Math.random() < 0.5 ? 'add' : 'status'))
      .subscribe(kind => {
        const projects = (this.store as any).projects?.() ?? [];
        if (kind === 'add') {
          const deadline = new Date(Date.now() + 1000 * 60 * 60 * 24 * (7 + Math.floor(Math.random()*30)))
            .toISOString().slice(0,10);
          this.bus.next({
            type: 'add',
            payload: { name: 'WS Project ' + Math.floor(Math.random()*1000), owner: 'WS Bot', deadline, status: 'Active' }
          });
        } else if (projects.length) {
          const pick = projects[Math.floor(Math.random()*projects.length)];
          const statuses: ProjectStatus[] = ['Active','Completed','Archived'];
          this.bus.next({ type: 'status', id: String(pick.id), status: statuses[Math.floor(Math.random()*statuses.length)] });
        }
      });
  }

  stop(): void { this.sub?.unsubscribe(); }
  ngOnDestroy(): void { this.stop(); }
}
