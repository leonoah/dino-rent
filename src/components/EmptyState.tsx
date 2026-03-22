import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ icon = '🦕', title, description, action, className }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col items-center justify-center py-20 px-4 text-center', className)}
    >
      <span className="text-6xl mb-4">{icon}</span>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      {description && (
        <p className="text-gray-500 max-w-sm mb-6">{description}</p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-btn font-semibold transition-colors"
        >
          {action.label}
        </button>
      )}
    </motion.div>
  );
}
