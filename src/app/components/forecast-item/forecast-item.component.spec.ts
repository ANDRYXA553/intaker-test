import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForecastItemComponent } from './forecast-item.component';
import { WeatherService } from '~services/weather.service';

describe('ForecastItemComponent', () => {
  let component: ForecastItemComponent;
  let fixture: ComponentFixture<ForecastItemComponent>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('WeatherService', ['getWeatherIconUrl']);

    await TestBed.configureTestingModule({
      imports: [ForecastItemComponent],
      providers: [{ provide: WeatherService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(ForecastItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('day', {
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
      dt_txt: '2023-03-15 12:00:00',
    });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
