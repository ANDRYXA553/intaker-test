import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { IWeather } from '~interfaces/weather.interface';
import { WeatherService } from '~services/weather.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-current-weather-container',
  templateUrl: './current-weather-container.component.html',
  imports: [MatButton, MatCard, MatCardContent, MatCardTitle, NgOptimizedImage, MatCardHeader],
  styleUrls: ['./current-weather-container.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrentWeatherContainerComponent {
  public currentWeather = input.required<IWeather>();
  public addToFavorite = output<string>();

  private weatherService = inject(WeatherService);

  public getWeatherIconUrl(iconCode: string): string {
    return this.weatherService.getWeatherIconUrl(iconCode);
  }
}
