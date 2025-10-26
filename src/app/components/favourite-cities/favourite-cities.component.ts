import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatChip, MatChipRemove } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-favourite-cities',
  templateUrl: './favourite-cities.component.html',
  imports: [MatChip, MatIcon, MatChipRemove],
  styleUrls: ['./favourite-cities.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavouriteCitiesComponent {
  public favCities = input.required<string[]>();
  public removeFromFavorite = output<string>();
  public selectFavorite = output<string>();
}
