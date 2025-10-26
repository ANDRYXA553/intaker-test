import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FavouriteCitiesComponent } from '~components/favourite-cities/favourite-cities.component';
import { WeatherSearchComponent } from '~components/weather-search/weather-search.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FavouriteCitiesComponent, WeatherSearchComponent],
})
export class HeaderComponent {
  public favCities = input.required<string[]>();
  public searchByCity = output<string>();
  public removeFromFavorite = output<string>();
}
