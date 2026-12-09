import React from 'react';
import { FiZap, FiCheck, FiStar } from 'react-icons/fi';

const MatchBadge = ({ score, level, size = 'md' }) => {
  if (score === null || score === undefined) return null;

  const num = Math.round(score);

  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';
  let icon = <FiZap className="w-3.5 h-3.5" />;
  let label = 'Match';

  if (num >= 85) {
    colorClasses = 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm shadow-emerald-500/20 border-transparent';
    icon = <FiStar className="w-3.5 h-3.5 fill-current" />;
    label = 'Excellent Match';
  } else if (num >= 70) {
    colorClasses = 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-sm shadow-sky-500/20 border-transparent';
    icon = <FiZap className="w-3.5 h-3.5" />;
    label = 'Great Match';
  } else if (num >= 50) {
    colorClasses = 'bg-teal-50 text-teal-800 border-teal-200';
    icon = <FiCheck className="w-3.5 h-3.5" />;
    label = 'Good Match';
  } else {
    colorClasses = 'bg-slate-100 text-slate-600 border-slate-200';
    icon = <FiZap className="w-3.5 h-3.5 text-slate-400" />;
    label = 'Potential Match';
  }

  const sizeClasses = size === 'sm'
    ? 'text-xs px-2.5 py-1 gap-1'
    : size === 'lg'
    ? 'text-sm px-4 py-1.5 gap-2 font-bold'
    : 'text-xs px-3 py-1 gap-1.5 font-semibold';

  return (
    <span
      className={`inline-flex items-center rounded-full border transition-transform hover:scale-105 ${sizeClasses} ${colorClasses}`}
      title={`${num}% compatibility with your volunteer profile`}
    >
      {icon}
      <span>{num}%</span>
      <span className="opacity-90">{label}</span>
    </span>
  );
};

export default MatchBadge;
