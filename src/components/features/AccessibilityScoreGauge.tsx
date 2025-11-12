import { getScoreColor, getScoreBgColor } from '../../utils/helpers';

export interface AccessibilityScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function AccessibilityScoreGauge({ score, size = 'md' }: AccessibilityScoreGaugeProps) {
  const sizeStyles = {
    sm: { container: 'h-24 w-24', text: 'text-2xl', label: 'text-xs' },
    md: { container: 'h-32 w-32', text: 'text-3xl', label: 'text-sm' },
    lg: { container: 'h-48 w-48', text: 'text-5xl', label: 'text-base' },
  };

  const styles = sizeStyles[size];
  const circumference = 2 * Math.PI * 45; // radius of 45
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${styles.container}`}>
        <svg className="transform -rotate-90 w-full h-full">
          {/* Background circle */}
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-slate-200"
          />
          {/* Progress circle */}
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`transition-all duration-1000 ease-out ${
              score >= 90
                ? 'text-green-500'
                : score >= 70
                ? 'text-yellow-500'
                : score >= 50
                ? 'text-orange-500'
                : 'text-red-500'
            }`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`font-bold ${styles.text} ${getScoreColor(score)}`}>
            {score}
          </span>
        </div>
      </div>
      <p className={`mt-2 font-medium text-slate-600 ${styles.label}`}>
        Accessibility Score
      </p>
    </div>
  );
}
