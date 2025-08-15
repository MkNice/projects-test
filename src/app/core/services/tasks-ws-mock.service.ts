import { Injectable, OnDestroy, inject } from '@angular/core';
import { Subscription, Subject, interval, map } from 'rxjs';
import { TaskStatus } from '../../shared/models/task.interface';
import { TaskStoreService } from '../store/task.store.service';

type WsEvent =
  | { type: 'add'; projectId: string; title: string }
  | { type: 'move'; id: string; status: TaskStatus };

@Injectable({ providedIn: 'root' })
export class TasksWsMockService implements OnDestroy {
  private readonly store = inject(TaskStoreService);
  private sub?: Subscription;
  private readonly events$ = new Subject<WsEvent>();
  readonly stream$ = this.events$.asObservable();

  public start(): void {
    this.sub = interval(5000).pipe(map(() => Math.random() < 0.5 ? 'add' : 'move'))
      .subscribe(kind => {
        const tasks = this.store.tasks();
        if (kind === 'add') {
          const anyProjectId = tasks[0]?.projectId ?? '1';
          this.events$.next({ type: 'add', projectId: anyProjectId, title: 'WS task ' + Math.floor(Math.random()*1000) });
        } else if (tasks.length) {
          const pick = tasks[Math.floor(Math.random() * tasks.length)];
          const statuses: TaskStatus[] = ['todo','in-progress','done'];
          this.events$.next({ type: 'move', id: pick.id, status: statuses[Math.floor(Math.random()*statuses.length)] });
        }
      });
  }

  public stop(): void { this.sub?.unsubscribe(); }
  public ngOnDestroy(): void { this.stop(); }
}
