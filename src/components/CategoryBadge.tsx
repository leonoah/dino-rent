import { cn } from '../lib/utils';

interface CategoryBadgeProps {
  name: string;
  className?: string;
}

export function CategoryBadge({ name, className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-light text-primary',
        className
      )}
    >
      {name}
    </span>
  );
}
