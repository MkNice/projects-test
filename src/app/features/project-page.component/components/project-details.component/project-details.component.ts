import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ProjectStoreService } from '../../../../core/store/project.store.service';
import { IProject } from '../../../../shared/models/project.interface';

@Component({
  selector: 'app-project-details',
  imports: [],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectDetailsComponent {
  private readonly store = inject(ProjectStoreService);

  public readonly id = input.required<string>();

  public readonly project = computed<IProject | undefined>(() =>
    this.store.getById(this.id())
  );
}
