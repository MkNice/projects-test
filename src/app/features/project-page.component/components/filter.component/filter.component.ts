import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectStatus } from '../../../../shared/models/project.interface';
import { PageFacade } from '../../../../core/facade/page.facade';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilterComponent {
  private readonly facade = inject(PageFacade);


  public readonly statuses: (ProjectStatus | 'All')[] = [
    'All',
    'Active',
    'Completed',
    'Archived'
  ];

  public onFilterChange(status: ProjectStatus | 'All'): void {
    this.facade.setStatus(status);
  }
}
