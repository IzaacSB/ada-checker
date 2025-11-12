import { CheckCircle, XCircle, Clock, Loader } from 'lucide-react';
import { Card, CardBody, Badge } from '../ui';
import type { ScanStatus } from '../../types';

export interface ScanProgressProps {
  status: ScanStatus;
  pagesScanned?: number;
  totalPages?: number;
  currentPage?: string;
}

export function ScanProgress({
  status,
  pagesScanned = 0,
  totalPages,
  currentPage,
}: ScanProgressProps) {
  const statusConfig = {
    pending: {
      icon: Clock,
      color: 'text-slate-500',
      bgColor: 'bg-slate-100',
      label: 'Queued',
    },
    scanning: {
      icon: Loader,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100',
      label: 'Scanning',
    },
    complete: {
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-100',
      label: 'Complete',
    },
    failed: {
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-100',
      label: 'Failed',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;
  const progress = totalPages ? (pagesScanned / totalPages) * 100 : 0;

  return (
    <Card>
      <CardBody className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className={`p-2 rounded-full ${config.bgColor}`}>
            <Icon
              className={`h-5 w-5 ${config.color} ${
                status === 'scanning' ? 'animate-spin' : ''
              }`}
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-semibold text-slate-900">Scan Status</h3>
              <Badge
                variant={
                  status === 'complete'
                    ? 'success'
                    : status === 'failed'
                    ? 'danger'
                    : status === 'scanning'
                    ? 'info'
                    : 'default'
                }
              >
                {config.label}
              </Badge>
            </div>
            {currentPage && (
              <p className="text-xs text-slate-600 truncate">
                Current: {currentPage}
              </p>
            )}
          </div>
        </div>

        {totalPages && status === 'scanning' && (
          <>
            <div className="mb-2">
              <div className="flex justify-between text-sm text-slate-600 mb-1">
                <span>Progress</span>
                <span>
                  {pagesScanned} / {totalPages} pages
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </>
        )}
      </CardBody>
    </Card>
  );
}
