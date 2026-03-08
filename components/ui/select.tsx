import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  error,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find(o => o.value === value);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`} ref={ref}>
      {label && (
        <label className="text-caption uppercase tracking-wider">{label}</label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`
            w-full flex items-center justify-between px-3 py-2 text-sm rounded
            bg-surface border border-border
            hover:border-border-hover
            focus:outline-none focus:border-border-focus focus:ring-1 focus:ring-primary/30
            transition-colors duration-100
            ${error ? 'border-error' : ''}
            ${!selected ? 'text-text-muted' : 'text-text-primary'}
          `}
        >
          <span>{selected?.label || placeholder}</span>
          <ChevronDownIcon className={`h-4 w-4 text-text-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute z-40 mt-1 w-full glass rounded shadow-lg py-1 animate-fade-in">
            {options.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`
                  w-full text-left px-3 py-2 text-sm transition-colors duration-75
                  ${option.value === value ? 'text-primary bg-primary-muted' : 'text-text-primary hover:bg-surface-hover'}
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  );
};
