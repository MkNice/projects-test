import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ITask, TaskStatus } from '../../../../shared/models/task.interface';

@Component({
  selector: 'app-kanban-column',
  imports: [CdkDropList, CdkDrag],
  templateUrl: './kanban-column.component.html',
  styleUrl: './kanban-column.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KanbanColumnComponent {
  public readonly title = input.required<string>();
  public readonly listId = input.required<string>();
  public readonly items = input.required<ITask[]>();
  public readonly target = input.required<TaskStatus>();
  public readonly connectedTo = input<string[]>([]);
  public readonly onMove = input.required<(id: string, status: TaskStatus) => void>();

  public drop(event: CdkDragDrop<ITask[]>): void {
    const task = event.item.data as ITask | undefined;
    if (!task) return;
    if (event.previousContainer === event.container) return;
    this.onMove()(task.id, this.target());
  }
}
