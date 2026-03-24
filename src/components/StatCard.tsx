import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StatCardProps } from '../types';

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color, bgColor, trend, trendUp }) => (
  <div className="card-base p-5 flex items-center gap-4 hover:shadow-card transition-shadow duration-300">
    <div
      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: bgColor, color }}
    >
      {icon}
    </div>
    <div className="min-w-0 flex-1">
      <p className="font-display font-extrabold text-2xl leading-none text-gray-900">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{label}</p>
      {trend && (
        <div className={`flex items-center gap-1 mt-1.5 text-2xs font-semibold ${trendUp !== false ? 'text-emerald-500' : 'text-red-400'}`}>
          {trendUp !== false ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {trend}
        </div>
      )}
    </div>
  </div>
);

export default StatCard;
