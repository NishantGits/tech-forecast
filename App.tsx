
import React, { useState, useEffect } from 'react';
import { fetchWeatherForecast } from './services/weatherService';
import type { WeatherData } from './types';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { Warnings } from './components/Warnings';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';

const App: React.FC = () => {
  const [location, setLocation] = useState<string>('Houston');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = (query: string) => {
    setLocation(query);
  };

  useEffect(() => {
    const loadData = async () => {
        if (!location) return;
        setLoading(true);
        setError(null);
        try {
            const data = await fetchWeatherForecast(location);
            setWeatherData(data);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred.');
            }
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    };
    loadData();
  }, [location]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 p-4 sm:p-6 lg:p-8">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}
      ></div>
      <div className="relative max-w-5xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <img src="https://iili.io/KCuObrQ.png" alt="Tech Forecast Logo" className="h-10 w-10" />
            <h1 className="text-3xl font-bold tracking-wider text-white">Tech Forecast</h1>
          </div>
          <SearchBar onSearch={handleSearch} initialQuery={location} />
        </header>

        <main>
          {loading && <Loader />}
          {error && !loading && <ErrorDisplay message={error} />}
          {weatherData && !loading && (
            <div className="space-y-8 animate-fade-in">
              <CurrentWeather data={weatherData} />
              <Warnings alerts={weatherData.alerts.alert} />
              <HourlyForecast 
                hours={weatherData.forecast.forecastday[0].hour}
                localTimeEpoch={new Date(weatherData.location.localtime).getTime() / 1000}
              />
              <DailyForecast days={weatherData.forecast.forecastday} />
            </div>
          )}
        </main>

        <footer className="text-center mt-12 text-sm text-slate-500">
            <p>Powered by WeatherAPI</p>
            <p>A NASA Space Apps Challenge Project</p>
            <p>© {new Date().getFullYear()} Tech Forecast</p>
        </footer>
      </div>
       <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
       `}</style>
    </div>
  );
};

export default App;
