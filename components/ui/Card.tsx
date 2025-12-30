import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, title, className = '' }) => {
  return (
    <div className={`bg-slate-800/80 border border-slate-700 rounded-xl p-6 shadow-xl backdrop-blur-sm ${className}`}>
      {title && (
        <h3 className="text-xl font-bold text-sky-400 mb-4 border-b border-slate-700 pb-2 uppercase tracking-wider text-sm font-mono">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};