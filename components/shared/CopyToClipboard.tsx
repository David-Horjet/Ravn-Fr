import React, { useState } from 'react';
import { ClipboardIcon, CheckIcon } from '@heroicons/react/24/outline';

interface CopyToClipboardProps {
  text: string;
  label?: string;
  truncate?: boolean;
}

export const CopyToClipboard: React.FC<CopyToClipboardProps> = ({
  text,
  label,
  truncate = true,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayText = label || (truncate ? `${text.slice(0, 6)}...${text.slice(-4)}` : text);

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono
        bg-surface-hover hover:bg-surface-active text-text-secondary
        transition-colors duration-100 group"
      title="Copy to clipboard"
    >
      <span>{displayText}</span>
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 text-success" />
      ) : (
        <ClipboardIcon className="h-3.5 w-3.5 text-text-muted group-hover:text-text-secondary transition-colors" />
      )}
    </button>
  );
};
