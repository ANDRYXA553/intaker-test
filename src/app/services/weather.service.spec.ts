import { WeatherService } from './weather.service';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { WeatherHttpService } from './http/weather-http.service';
import { IForecastItem } from '~interfaces/forecast.interface';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('WeatherService', () => {
  let service: WeatherService;
  let weatherHttpServiceSpy: jasmine.SpyObj<WeatherHttpService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('WeatherHttpService', ['getCurrentWeather', 'getForecast']);

    TestBed.configureTestingModule({
      providers: [
        provideHttpClientTesting(),
        WeatherService,
        { provide: WeatherHttpService, useValue: spy },
      ],
    });
    service = TestBed.inject(WeatherService);
    weatherHttpServiceSpy = TestBed.inject(
      WeatherHttpService,
    ) as jasmine.SpyObj<WeatherHttpService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return correct weather icon url', () => {
    const iconCode = '01d';
    const expectedUrl = `https://openweathermap.org/img/w/${iconCode}.png`;
    expect(service.getWeatherIconUrl(iconCode)).toBe(expectedUrl);
  });
  it('should return current weather data', (done) => {
    const mockWeather = { name: 'London', main: { temp: 20 } } as any;
    weatherHttpServiceSpy.getCurrentWeather.and.returnValue(of(mockWeather));

    service.getCurrentWeather('London').subscribe((weather) => {
      expect(weather).toEqual(mockWeather);
      done();
    });
  });

  it('should return filtered forecast data', (done) => {
    const mockForecastList = [
      {
        dt: 1678886400,
        main: {
          temp: 10,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 15, 2023
      {
        dt: 1678972800,
        main: {
          temp: 12,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 16, 2023
      {
        dt: 1678976400,
        main: {
          temp: 13,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 16, 2023 (same day)
      {
        dt: 1679059200,
        main: {
          temp: 15,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 17, 2023
      {
        dt: 1679145600,
        main: {
          temp: 18,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 18, 2023
      {
        dt: 1679232000,
        main: {
          temp: 20,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 19, 2023
      {
        dt: 1679318400,
        main: {
          temp: 22,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      }, // March 20, 2023
    ] as any[];

    const expectedFilteredForecast: IForecastItem[] = [
      {
        dt: 1678886400,
        main: {
          temp: 10,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      },
      {
        dt: 1678972800,
        main: {
          temp: 12,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      },
      {
        dt: 1679059200,
        main: {
          temp: 15,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      },
      {
        dt: 1679145600,
        main: {
          temp: 18,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      },
      {
        dt: 1679232000,
        main: {
          temp: 20,
          feels_like: 0,
          temp_min: 0,
          temp_max: 0,
          pressure: 0,
          sea_level: 0,
          grnd_level: 0,
          humidity: 0,
          temp_kf: 0,
        },
        weather: [],
        clouds: { all: 0 },
        wind: { speed: 0, deg: 0, gust: 0 },
        visibility: 0,
        pop: 0,
        sys: { pod: 'd' },
        dt_txt: '',
      },
    ];

    weatherHttpServiceSpy.getForecast.and.returnValue(of({ list: mockForecastList }));

    service.getForecast('London', 5).subscribe((forecast) => {
      expect(forecast).toEqual(expectedFilteredForecast);
      expect(forecast.length).toBe(5);
      done();
    });
  });
});
