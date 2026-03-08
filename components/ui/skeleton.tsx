import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
  width?: string;
  height?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rect',
  width,
  height,
}) => {
  const baseClasses = 'bg-surface-hover animate-shimmer';
  const backgroundStyle = {
    backgroundImage: 'linear-gradient(90deg, transparent, hsl(var(--surface-active)), transparent)',
    backgroundSize: '200% 100%',
  };

  const variantClasses = {
    text: 'h-4 rounded',
    rect: 'rounded',
    circle: 'rounded-full',
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{ width, height, ...backgroundStyle }}
    />
  );
};

export const AgentCardSkeleton: React.FC = () => (
  <div className="bg-surface border border-border rounded-lg p-4 space-y-3">
    <div className="flex items-center justify-between">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-5 w-16" />
    </div>
    <Skeleton className="h-4 w-48" />
    <div className="flex items-center justify-between pt-2">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-4 w-20" />
    </div>
  </div>
);

export const LogRowSkeleton: React.FC = () => (
  <div className="flex items-center gap-4 px-4 py-3 border-b border-border">
    <Skeleton className="h-4 w-16" />
    <Skeleton className="h-4 w-20" />
    <Skeleton className="h-4 flex-1" />
    <Skeleton className="h-4 w-24" />
  </div>
);
