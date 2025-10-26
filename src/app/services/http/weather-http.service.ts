import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IWeather } from '~interfaces/weather.interface';
import { IForecastItem } from '~interfaces/forecast.interface';
import { environment } from '../../../environments/environment';
import { HTTP_ERROR_SNACK_BAR_TOKEN } from '../../tokens/http-error-snackbar.token';
import {
  HTTP_ERROR_FAILED_LOAD_CURRENT_FORECAST,
  HTTP_ERROR_FAILED_LOAD_CURRENT_WEATHER,
} from '../../constansts/http-error-messages';
import { withCache } from '@ngneat/cashew';

@Injectable({
  providedIn: 'root',
})
export class WeatherHttpService {
  private apiUrl = environment.openweathermapApiUrl;

  constructor(private http: HttpClient) {}

  public getCurrentWeather(city: string): Observable<IWeather> {
    return this.http.get<IWeather>(`${this.apiUrl}/weather?q=${city}&units=metric`, {
      context: withCache().set(HTTP_ERROR_SNACK_BAR_TOKEN, HTTP_ERROR_FAILED_LOAD_CURRENT_WEATHER),
    });
  }

  public getForecast(city: string): Observable<{ list: IForecastItem[] }> {
    return this.http.get<{ list: IForecastItem[] }>(
      `${this.apiUrl}/forecast?q=${city}&units=metric`,
      {
        context: withCache().set(
          HTTP_ERROR_SNACK_BAR_TOKEN,
          HTTP_ERROR_FAILED_LOAD_CURRENT_FORECAST,
        ),
      },
    );
  }
}
