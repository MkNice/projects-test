import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PageFacade } from '../../../../core/facade/page.facade';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchComponent {
  private readonly facade = inject(PageFacade);

  public onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.facade.setSearch(input.value);
  }
}
