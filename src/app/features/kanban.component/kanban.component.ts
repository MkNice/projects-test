import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { CdkDropListGroup } from '@angular/cdk/drag-drop';
import { TaskStoreService } from '../../core/store/task.store.service';
import { TaskStatus } from '../../shared/models/task.interface';
import { KanbanColumnComponent } from './components/kanban-column.component/kanban-column.component';
import { PageFacade } from '../../core/facade/page.facade';

@Component({
  selector: 'app-kanban',
  imports: [CdkDropListGroup, KanbanColumnComponent],
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KanbanComponent {
  private readonly facade = inject(PageFacade);

  public readonly id = input.required<string>({ alias: 'id' });

  public readonly cols = this.facade.columns(() => this.id());

  public addQuick(title: string): void { this.facade.addTaskQuick(this.id(), title); }
  public move(id: string, s: TaskStatus): void { this.facade.moveTask(id, s); }

  public connectedTo(listId: string): string[] {
    return this.cols.filter(c => c.id !== listId).map(c => c.id);
  }
}