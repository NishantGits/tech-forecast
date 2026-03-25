
import React from 'react';
import type { ForecastDay } from '../types';

interface DailyForecastProps {
  days: ForecastDay[];
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ days }) => {
  return (
    <div className="bg-slate-900/40 backdrop-blur-sm p-6 rounded-3xl border border-slate-800">
      <h3 className="text-xl font-bold text-white mb-4">7-Day Forecast</h3>
      <div className="space-y-3">
        {days.map((day, index) => (
          <div key={day.date} className="grid grid-cols-3 md:grid-cols-4 items-center bg-slate-800/50 p-3 rounded-lg gap-4">
            <p className="font-semibold text-gray-300">
              {index === 0 ? 'Today' : new Date(day.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })}
            </p>
            <div className="flex items-center justify-center">
              <img src={day.day.condition.icon} alt={day.day.condition.text} className="w-10 h-10" />
            </div>
            <p className="text-gray-400 text-sm hidden md:block text-center">{day.day.condition.text}</p>
            <div className="text-right">
                <span className="font-bold text-white">{Math.round(day.day.maxtemp_c)}°</span>
                <span className="text-gray-400"> / {Math.round(day.day.mintemp_c)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
