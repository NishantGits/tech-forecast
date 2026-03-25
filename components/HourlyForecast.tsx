
import React from 'react';
import type { HourForecast } from '../types';

interface HourlyForecastProps {
  hours: HourForecast[];
  localTimeEpoch: number;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hours, localTimeEpoch }) => {
  const futureHours = hours.filter(hour => hour.time_epoch > localTimeEpoch);

  return (
    <div className="bg-slate-900/40 backdrop-blur-sm p-6 rounded-3xl border border-slate-800">
      <h3 className="text-xl font-bold text-white mb-4">Hourly Forecast</h3>
      <div className="flex overflow-x-auto space-x-4 pb-4">
        {futureHours.slice(0, 24).map((hour) => (
          <div key={hour.time_epoch} className="flex-shrink-0 w-28 text-center bg-slate-800/50 p-4 rounded-xl flex flex-col items-center justify-between space-y-2">
            <p className="font-semibold text-gray-300">{new Date(hour.time).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })}</p>
            <img src={hour.condition.icon} alt={hour.condition.text} className="w-12 h-12" />
            <p className="text-2xl font-bold text-white">{Math.round(hour.temp_c)}°C</p>
            <div className="flex items-center space-x-1 text-cyan-400 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.224 7.224a.75.75 0 011.06 0l2.25 2.25a.75.75 0 01-1.06 1.06l-2.25-2.25a.75.75 0 010-1.06zM8.25 10.5a.75.75 0 011.06 0l2.25 2.25a.75.75 0 01-1.06 1.06L8.25 11.56a.75.75 0 010-1.06zM11.276 7.224a.75.75 0 011.06 0l2.25 2.25a.75.75 0 01-1.06 1.06l-2.25-2.25a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>
                <span>{hour.chance_of_rain}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
