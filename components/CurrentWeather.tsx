import React from 'react';
import type { WeatherData } from '../types';

interface CurrentWeatherProps {
    data: WeatherData;
}

const InfoTile: React.FC<{ icon: JSX.Element; label: string; value: string | number }> = ({ icon, label, value }) => (
    <div className="flex items-center space-x-3 bg-slate-800/50 p-4 rounded-lg">
        <div className="text-cyan-400">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-lg font-bold text-white">{value}</p>
        </div>
    </div>
);

const HumidityIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
    </svg>
);
const WindIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M9.59 4.59A2 2 0 1 1 11 8H2"/>
        <path d="M12.5 16a2 2 0 1 0 .9-3.76L11 12H2"/>
        <path d="M14.5 20a2 2 0 1 1-2-3.46L11 16H2"/>
    </svg>
);
const FeelsLikeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>
    </svg>
);
const UvIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2"/>
        <path d="M12 20v2"/>
        <path d="m4.93 4.93 1.41 1.41"/>
        <path d="m17.66 17.66 1.41 1.41"/>
        <path d="M2 12h2"/>
        <path d="M20 12h2"/>
        <path d="m6.34 17.66-1.41 1.41"/>
        <path d="m19.07 4.93-1.41 1.41"/>
    {/* FIX: Property 'ag' does not exist on type 'JSX.IntrinsicElements'. Corrected typo from </ag> to </svg>. */}
    </svg>
);

const SunriseIcon = () => (
    <img src="https://cdn-icons-png.flaticon.com/512/8098/8098355.png" alt="Sunrise icon" className="h-6 w-6" />
);

const SunsetIcon = () => (
    <img src="https://cdn-icons-png.flaticon.com/512/8098/8098358.png" alt="Sunset icon" className="h-6 w-6" />
);


export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data }) => {
    const { location, current, forecast } = data;
    const todayAstro = forecast.forecastday[0].astro;

    return (
        <div className="bg-slate-900/40 backdrop-blur-sm p-8 rounded-3xl border border-slate-800 text-white shadow-2xl shadow-cyan-500/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                {/* Left side: Location and main temp */}
                <div className="text-center md:text-left">
                    <h2 className="text-4xl font-bold tracking-tight">{location.name}</h2>
                    <p className="text-gray-400">{location.region}, {location.country}</p>
                    <p className="text-lg text-gray-300 mt-2">{new Date(location.localtime).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
                        <img src={current.condition.icon.replace('64x64', '128x128')} alt={current.condition.text} className="w-24 h-24" />
                        <div>
                            <p className="text-7xl font-extrabold">{Math.round(current.temp_c)}°C</p>
                            <p className="text-xl text-cyan-400">{current.condition.text}</p>
                        </div>
                    </div>
                </div>
                {/* Right side: Details grid */}
                <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                    <InfoTile icon={<FeelsLikeIcon />} label="Feels Like" value={`${Math.round(current.feelslike_c)}°C`} />
                    <InfoTile icon={<WindIcon />} label="Wind" value={`${current.wind_kph} kph`} />
                    <InfoTile icon={<HumidityIcon />} label="Humidity" value={`${current.humidity}%`} />
                    <InfoTile icon={<UvIcon />} label="UV Index" value={current.uv} />
                    <InfoTile icon={<SunriseIcon />} label="Sunrise" value={todayAstro.sunrise} />
                    <InfoTile icon={<SunsetIcon />} label="Sunset" value={todayAstro.sunset} />
                </div>
            </div>
        </div>
    );
};