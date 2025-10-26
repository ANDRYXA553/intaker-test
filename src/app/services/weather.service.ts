import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { IWeather } from '~interfaces/weather.interface';
import { WeatherHttpService } from '~services/http/weather-http.service';
import { IForecastItem } from '~interfaces/forecast.interface';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private weatherHttpService = inject(WeatherHttpService);

  public getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/w/${iconCode}.png`;
  }

  public getCurrentWeather(city: string): Observable<IWeather> {
    return this.weatherHttpService.getCurrentWeather(city).pipe();
  }

  public getForecast(city: string, daysFor = 5): Observable<IForecastItem[]> {
    return this.weatherHttpService
      .getForecast(city)
      .pipe(map((value) => WeatherService.filterDailyForecast(value.list, daysFor)));
  }

  private static filterDailyForecast(list: IForecastItem[], daysFor: number): IForecastItem[] {
    const dailyData: IForecastItem[] = [];
    const seenDates = new Set();

    for (const item of list) {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!seenDates.has(date)) {
        dailyData.push(item);
        seenDates.add(date);
        if (dailyData.length === daysFor) break;
      }
    }
    return dailyData;
  }
}
