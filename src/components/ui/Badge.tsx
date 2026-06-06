import React from 'react';
import type { TaskStatus } from '../../types';

interface BadgeProps {
  status: TaskStatus | 'running' | string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  const normStatus = status.toLowerCase();

  let colorClasses = "bg-bauhaus-white text-bauhaus-black";

  if (normStatus === 'pending') {
    colorClasses = "bg-bauhaus-yellow text-bauhaus-black";
  } else if (normStatus === 'in_progress' || normStatus === 'running') {
    colorClasses = "bg-bauhaus-blue text-white";
  } else if (normStatus === 'completed') {
    colorClasses = "bg-bauhaus-black text-white";
  } else if (normStatus === 'failed') {
    colorClasses = "bg-bauhaus-red text-white";
  }

  return (
    <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest border-2 border-bauhaus-black rounded-none ${colorClasses} ${className}`}>
      {status.replace('_', ' ')}
    </span>
  );
};
