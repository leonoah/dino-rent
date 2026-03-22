import { cn } from '../lib/utils';

interface DangerMeterProps {
  level: 1 | 2 | 3 | 4 | 5;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

const levelLabels = ['Harmless', 'Low', 'Moderate', 'High', 'Extreme'];
const levelColors = [
  'text-green-500',
  'text-lime-500',
  'text-yellow-500',
  'text-orange-500',
  'text-red-600',
];

export function DangerMeter({ level, showLabel = false, size = 'sm' }: DangerMeterProps) {
  const skullSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={cn(
              skullSize,
              'transition-opacity',
              i < level ? levelColors[level - 1] : 'text-gray-200'
            )}
          >
            💀
          </span>
        ))}
      </div>
      {showLabel && (
        <span className={cn('text-xs font-medium', levelColors[level - 1])}>
          {levelLabels[level - 1]}
        </span>
      )}
    </div>
  );
}
