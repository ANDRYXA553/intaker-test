import { MainWeather } from '~interfaces/main-weather.interface';
import { Coord } from '~interfaces/coor';
import { WeatherDetails } from '~interfaces/weather-details';
import { Wind } from '~interfaces/wind';
import { Clouds } from '~interfaces/clouds';
import { Sys } from '~interfaces/sys.interface';

export interface IWeather {
  coord: Coord;
  weather: WeatherDetails[];
  base: string;
  main: MainWeather;
  visibility: number;
  wind: Wind;
  clouds: Clouds;
  dt: number;
  sys: Sys;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}
