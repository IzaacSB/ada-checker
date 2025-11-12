import { Card, CardBody } from '../ui';
import { calculatePercentage } from '../../utils/helpers';

export interface UsageBarProps {
  used: number;
  limit: number;
  label?: string;
}

export function UsageBar({ used, limit, label = 'Scans' }: UsageBarProps) {
  const percentage = calculatePercentage(used, limit);
  const isNearLimit = percentage >= 80;
  const isAtLimit = percentage >= 100;

  return (
    <Card>
      <CardBody className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-slate-900">{label} Usage</h3>
          <span
            className={`text-sm font-medium ${
              isAtLimit
                ? 'text-red-600'
                : isNearLimit
                ? 'text-amber-600'
                : 'text-slate-600'
            }`}
          >
            {used} / {limit}
          </span>
        </div>

        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${
              isAtLimit
                ? 'bg-red-500'
                : isNearLimit
                ? 'bg-amber-500'
                : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        <p className="text-xs text-slate-500 mt-2">
          {isAtLimit
            ? 'Limit reached. Upgrade to continue scanning.'
            : isNearLimit
            ? 'Approaching limit. Consider upgrading.'
            : `${limit - used} ${label.toLowerCase()} remaining this month.`}
        </p>
      </CardBody>
    </Card>
  );
}
