import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  cutCorner?: boolean;
  hover?: boolean;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  cutCorner = true,
  hover = false,
  onClick,
  padding = 'md',
}) => {
  if (!cutCorner) {
    return (
      <div
        onClick={onClick}
        className={`
          bg-surface border border-border rounded-lg
          ${hover ? 'hover:border-border-hover hover:shadow-md cursor-pointer transition-all duration-150' : ''}
          ${paddingClasses[padding]}
          ${className}
        `}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`relative group ${onClick || hover ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Emerald accent border layer */}
      <div
        className="absolute inset-0 cut-corner bg-primary/20 group-hover:bg-primary/30 transition-colors duration-150"
        aria-hidden
      />
      {/* Border layer */}
      <div
        className="absolute inset-0 cut-corner bg-border group-hover:bg-border-hover transition-colors duration-150"
        style={{ margin: '1px' }}
        aria-hidden
      />
      {/* Content layer */}
      <div
        className={`relative cut-corner bg-surface ${hover ? 'group-hover:bg-surface-hover transition-colors duration-150' : ''} ${paddingClasses[padding]}`}
        style={{ margin: '2px' }}
      >
        {children}
      </div>
    </div>
  );
};
