import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectStoreService } from '../../../../core/store/project.store.service';
import { ProjectStatus } from '../../../../shared/models/project.interface';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilterComponent {
  private readonly store = inject(ProjectStoreService);

  public readonly statuses: (ProjectStatus | 'All')[] = [
    'All',
    'Active',
    'Completed',
    'Archived'
  ];

  public onFilterChange(status: ProjectStatus | 'All'): void {
    this.store.setStatusFilter(status);
  }
}
