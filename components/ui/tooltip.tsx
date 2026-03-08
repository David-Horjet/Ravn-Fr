import React, { useState, useRef } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/outline';

interface TooltipProps {
  content: string;
  children?: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const RavnTooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
}) => {
  const [visible, setVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children || <InformationCircleIcon className="h-4 w-4 text-text-muted cursor-help" />}
      {visible && (
        <span
          className={`
            absolute z-50 px-3 py-2 text-xs font-medium
            bg-foreground text-text-inverse rounded shadow-lg
            whitespace-nowrap animate-fade-in pointer-events-none
            ${positionClasses[position]}
          `}
        >
          {content}
        </span>
      )}
    </span>
  );
};
