import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FilterComponent } from "./components/filter.component/filter.component";
import { ProjectsComponent } from "./components/projects.component/projects.component";
import { SearchComponent } from "./components/search.component/search.component";
import { CreateProjectComponent } from '../../shared/UI/modals/create-project.component/create-project.component';
import { ProjectStoreService } from '../../core/store/project.store.service';

@Component({
  selector: 'app-project-page',
  imports: [FilterComponent, ProjectsComponent, SearchComponent],
  templateUrl: './project-page.component.html',
  styleUrl: './project-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectPageComponent {
  private readonly dialog = inject(MatDialog);
  private readonly projectStore = inject(ProjectStoreService);
  public openCreateProjectModal(): void {
    this.dialog.open(CreateProjectComponent, {
      width: '500px'
    }).afterClosed().subscribe((result) => {
      if (!result) return;
      this.projectStore.addProject(result);

    })
  }
}
