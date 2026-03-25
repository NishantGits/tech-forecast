
import React from 'react';
import type { Alert } from '../types';

interface WarningsProps {
  alerts: Alert[];
}

const WarningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);


export const Warnings: React.FC<WarningsProps> = ({ alerts }) => {
    if (!alerts || alerts.length === 0) {
        return null;
    }

    const getSeverityColor = (severity: string) => {
        switch (severity.toLowerCase()) {
            case 'extreme':
            case 'severe':
                return 'text-red-400';
            case 'moderate':
                return 'text-orange-400';
            default:
                return 'text-yellow-400';
        }
    };

    return (
        <div className="bg-amber-900/40 backdrop-blur-sm p-6 rounded-3xl border border-amber-800">
            <h3 className="text-xl font-bold text-white mb-4">Active Weather Alerts</h3>
            <div className="space-y-4">
                {alerts.map((alert, index) => (
                    <div key={index} className="bg-slate-800/50 p-4 rounded-lg">
                        <div className="flex items-start space-x-4">
                            <div className={`flex-shrink-0 pt-1 ${getSeverityColor(alert.severity)}`}>
                                <WarningIcon />
                              </div>
                            <div>
                                <h4 className="font-bold text-lg text-white">{alert.headline}</h4>
                                <p className="text-sm font-medium">
                                    <span className={`${getSeverityColor(alert.severity)}`}>{alert.severity}</span>
                                    <span className="text-gray-400"> - {alert.event}</span>
                                </p>
                                <p className="mt-2 text-gray-300">{alert.instruction}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
