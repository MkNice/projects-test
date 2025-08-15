import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ProjectStoreService } from '../../../../core/store/project.store.service';
import { IProject } from '../../../../shared/models/project.interface';
import { Router, RouterModule } from '@angular/router';
import { Location } from '@angular/common';
import { PageFacade } from '../../../../core/facade/page.facade';
@Component({
  selector: 'app-project-details',
  imports: [RouterModule],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectDetailsComponent {
  private readonly facade = inject(PageFacade);
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  public readonly id = input.required<string>();

  public readonly project = computed<IProject | undefined>(() => this.facade.byId(this.id()));

  public goBack(): void {
    if (history.length > 1) this.location.back();
    else this.router.navigate(['/projects']);
  }
}
