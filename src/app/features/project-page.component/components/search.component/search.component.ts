import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectStoreService } from '../../../../core/store/project.store.service';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchComponent {
  private readonly store = inject(ProjectStoreService);

  public onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.store.setSearchQuery(input.value);
  }
}
