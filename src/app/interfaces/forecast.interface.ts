export interface IForecastItem {
  dt: number;
  main: IForecastMain;
  weather: IForecastWeather[];
  clouds: IForecastClouds;
  wind: IForecastWind;
  visibility: number;
  pop: number;
  rain?: IForecastRain;
  sys: IForecastSys;
  dt_txt: string;
}

export interface IForecastMain {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  sea_level: number;
  grnd_level: number;
  humidity: number;
  temp_kf: number;
}

export interface IForecastWeather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface IForecastClouds {
  all: number;
}

export interface IForecastWind {
  speed: number;
  deg: number;
  gust: number;
}

export interface IForecastRain {
  ['3h']: number;
}

export interface IForecastSys {
  pod: 'd' | 'n';
}
