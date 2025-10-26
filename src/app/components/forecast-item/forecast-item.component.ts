import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { DatePipe, NgOptimizedImage } from '@angular/common';
import { WeatherService } from '~services/weather.service';
import { IForecastItem } from '~interfaces/forecast.interface';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-forecast-item',
  templateUrl: './forecast-item.component.html',
  imports: [DatePipe, NgOptimizedImage, MatCard, MatCardContent, MatCardHeader, MatCardTitle],
  styleUrls: ['./forecast-item.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForecastItemComponent {
  public day = input.required<IForecastItem>();

  private weatherService = inject(WeatherService);

  public getWeatherIconUrl(iconCode: string): string {
    return this.weatherService.getWeatherIconUrl(iconCode);
  }
}
