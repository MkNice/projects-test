import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PageFacade } from '../../../../core/facade/page.facade';

@Component({
  selector: 'app-projects',
  imports: [RouterModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  private readonly facade = inject(PageFacade);
  public readonly projects = this.facade.list.bind(this.facade);
}
