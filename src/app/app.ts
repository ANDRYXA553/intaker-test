import { ChangeDetectionStrategy, Component, inject, model, OnInit } from '@angular/core';
import { of } from 'rxjs';
import { WeatherService } from '~services/weather.service';
import { CurrentWeatherContainerComponent } from '~components/current-weather-container/current-weather-container.component';
import { ForecastListComponent } from '~components/forecast-list/forecast-list.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { FavouriteCitiesService } from '~services/favourite-cities.service';
import { HeaderComponent } from './core/components/header/header.component';

@Component({
  selector: 'app-root',
  imports: [CurrentWeatherContainerComponent, ForecastListComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  private favouriteCitiesService = inject(FavouriteCitiesService);
  private weatherService = inject(WeatherService);

  public cityNameModel = model<string>('');
  public favouriteCities = this.favouriteCitiesService.favoriteCities;

  public currentWeather = rxResource({
    params: () => ({
      cityName: this.cityNameModel(),
    }),
    stream: ({ params }) => {
      if (!params.cityName) return of(undefined);

      return this.weatherService.getCurrentWeather(params.cityName).pipe();
    },
  });

  public fiveDayForecast = rxResource({
    params: () => ({
      cityName: this.cityNameModel(),
    }),
    stream: ({ params }) => {
      if (!params.cityName) return of(undefined);
      return this.weatherService.getForecast(params.cityName);
    },
  });

  ngOnInit(): void {
    this.favouriteCitiesService.loadFavoriteCities();
  }

  public searchWeather(cityName: string) {
    this.cityNameModel.set(cityName);
  }

  public removeFavoriteCity(cityName: string): void {
    this.favouriteCitiesService.removeFavoriteCity(cityName);
  }

  public addFavoriteCity(cityName: string): void {
    this.favouriteCitiesService.addFavoriteCity(cityName);
  }
}
