import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectStoreService } from '../../../../core/store/project.store.service';
import { ProjectStatus } from '../../../../shared/models/project.interface';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-projects',
  imports: [RouterModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  private store = inject(ProjectStoreService);

  public projects = this.store.filteredProjects;

  public changeStatus(id: number, status: ProjectStatus): void {
    this.store.updateStatus(id, status);
  }
}
