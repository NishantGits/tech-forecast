
export interface WeatherLocation {
  name: string;
  region: string;
  country: string;
  localtime: string;
}

export interface Condition {
  text: string;
  icon: string;
  code: number;
}

export interface CurrentWeather {
  temp_c: number;
  temp_f: number;
  condition: Condition;
  wind_kph: number;
  humidity: number;
  feelslike_c: number;
  uv: number;
  vis_km: number;
}

export interface DayForecast {
  maxtemp_c: number;
  mintemp_c: number;
  avgtemp_c: number;
  condition: Condition;
}

export interface Astro {
    sunrise: string;
    sunset: string;
}

export interface HourForecast {
  time_epoch: number;
  time: string;
  temp_c: number;
  condition: Condition;
  chance_of_rain: number;
}

export interface ForecastDay {
  date: string;
  day: DayForecast;
  astro: Astro;
  hour: HourForecast[];
}

export interface Alert {
  headline: string;
  msgtype: string;
  severity: string;
  urgency: string;
  areas: string;
  category: string;
  certainty: string;
  event: string;
  note: string;
  effective: string;
  expires: string;
  desc: string;
  instruction: string;
}

export interface WeatherData {
  location: WeatherLocation;
  current: CurrentWeather;
  forecast: {
    forecastday: ForecastDay[];
  };
  alerts: {
    alert: Alert[];
  };
}
