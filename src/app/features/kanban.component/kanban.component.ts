import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { CdkDropListGroup } from '@angular/cdk/drag-drop';
import { TaskStoreService } from '../../core/store/task.store.service';
import { TaskStatus } from '../../shared/models/task.interface';
import { KanbanColumnComponent } from './components/kanban-column.component/kanban-column.component';

@Component({
  selector: 'app-kanban',
  imports: [CdkDropListGroup, KanbanColumnComponent],
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KanbanComponent {
  private readonly store = inject(TaskStoreService);

  public readonly projectId = input<string>('', { alias: 'id' });

  public readonly cols = this.store.kanbanColumns(() => this.projectId());

  public move(id: string, status: TaskStatus): void {
    this.store.moveTask(id, status);
  }

  public addQuick(title: string): void {
    this.store.addQuick(this.projectId(), title);
  }

  public connectedTo(id: string): string[] {
    return this.cols.filter(c => c.id !== id).map(c => c.id);
  }
}
