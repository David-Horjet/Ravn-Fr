import React, { useState } from 'react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { CopyToClipboard } from '@/components/shared/CopyToClipboard';
import { RavnBadge } from '@/components/ui/RavnBadge';
import { LogRowSkeleton } from '@/components/ui/RavnSkeleton';
import { getExplorerTxUrl } from '@/lib/constants';
import type { LogEntry, LogActionType, LogStatus } from '@/types';
import {
  ArrowTopRightOnSquareIcon,
  ChevronDownIcon,
  FunnelIcon,
} from '@heroicons/react/24/outline';

interface LogsTableProps {
  logs: LogEntry[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

const actionTypeLabels: Record<LogActionType, string> = {
  swap: 'Swap',
  trade: 'Trade',
  hold: 'Hold',
  rejected: 'Rejected',
  error: 'Error',
  info: 'Info',
};

const actionTypeColors: Record<LogActionType, 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  swap: 'primary',
  trade: 'success',
  hold: 'info',
  rejected: 'warning',
  error: 'error',
  info: 'default',
};

export const LogsTable: React.FC<LogsTableProps> = ({
  logs,
  loading,
  onLoadMore,
  hasMore,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<LogStatus | 'all'>('all');
  const [actionFilter, setActionFilter] = useState<LogActionType | 'all'>('all');

  const filtered = logs.filter(l => {
    if (statusFilter !== 'all' && l.status !== statusFilter) return false;
    if (actionFilter !== 'all' && l.actionType !== actionFilter) return false;
    return true;
  });

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <FunnelIcon className="h-4 w-4 text-text-muted" />
        <select
          value={actionFilter}
          onChange={e => setActionFilter(e.target.value as LogActionType | 'all')}
          className="text-xs px-2 py-1 rounded bg-surface border border-border text-text-secondary focus:outline-none focus:border-border-focus"
        >
          <option value="all">All Actions</option>
          {Object.entries(actionTypeLabels).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as LogStatus | 'all')}
          className="text-xs px-2 py-1 rounded bg-surface border border-border text-text-secondary focus:outline-none focus:border-border-focus"
        >
          <option value="all">All Status</option>
          <option value="success">Success</option>
          <option value="failed">Failed</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
        <span className="text-caption ml-auto">{filtered.length} entries</span>
      </div>

      {/* Table */}
      <div className="border border-border rounded-lg overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[100px_80px_1fr_140px_40px] gap-2 px-4 py-2 bg-surface-hover text-caption uppercase tracking-wider border-b border-border">
          <span>Action</span>
          <span>Status</span>
          <span>Details</span>
          <span>Time</span>
          <span></span>
        </div>

        {/* Rows */}
        {loading && filtered.length === 0 ? (
          Array.from({ length: 5 }).map((_, i) => <LogRowSkeleton key={i} />)
        ) : filtered.length === 0 ? (
          <div className="px-4 py-8 text-center text-text-muted text-sm">No log entries found</div>
        ) : (
          filtered.map(log => (
            <div key={log.id}>
              <div
                className="grid grid-cols-[100px_80px_1fr_140px_40px] gap-2 px-4 py-2.5 border-b border-border hover:bg-surface-hover transition-colors cursor-pointer items-center"
                onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
              >
                <RavnBadge variant={actionTypeColors[log.actionType]}>
                  {actionTypeLabels[log.actionType]}
                </RavnBadge>
                <StatusBadge status={log.status} dot={false} />
                <span className="text-xs text-text-secondary truncate">
                  {log.tokenIn && log.tokenOut
                    ? `${log.amountIn} ${log.tokenIn} → ${log.amountOut} ${log.tokenOut}`
                    : log.reason || '—'}
                </span>
                <span className="text-xs text-text-muted">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
                <ChevronDownIcon className={`h-4 w-4 text-text-muted transition-transform ${expandedId === log.id ? 'rotate-180' : ''}`} />
              </div>

              {expandedId === log.id && (
                <div className="px-4 py-3 bg-surface-hover border-b border-border animate-fade-in space-y-2">
                  {log.reason && (
                    <p className="text-xs"><span className="text-text-muted">Reason:</span> <span className="text-text-secondary">{log.reason}</span></p>
                  )}
                  {log.txSignature && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-text-muted">TX:</span>
                      <CopyToClipboard text={log.txSignature} />
                      <a
                        href={getExplorerTxUrl(log.txSignature)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1"
                      >
                        Explorer <ArrowTopRightOnSquareIcon className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                  {log.details && (
                    <pre className="text-xs bg-surface p-2 rounded overflow-x-auto text-text-muted">
                      {JSON.stringify(log.details, null, 2)}
                    </pre>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {hasMore && onLoadMore && (
        <div className="flex justify-center mt-4">
          <button
            onClick={onLoadMore}
            className="text-xs text-primary hover:underline font-medium"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
};
