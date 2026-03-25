
import { API_BASE_URL, API_KEY } from '../constants';
import type { WeatherData } from '../types';

export const fetchWeatherForecast = async (location: string): Promise<WeatherData> => {
  if (!API_KEY) {
    throw new Error('WeatherAPI key is missing. Please add VITE_WEATHER_API_KEY to your .env file.');
  }
  const url = `${API_BASE_URL}/forecast.json?key=${API_KEY}&q=${location}&days=7&aqi=no&alerts=yes`;

  const response = await fetch(url);

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error.message || 'Failed to fetch weather data');
  }

  const data: WeatherData = await response.json();
  return data;
};
