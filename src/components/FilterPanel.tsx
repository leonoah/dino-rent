import { mockCategories } from '../data/mockData';
import { useFilterStore } from '../stores/filterStore';
import { cn } from '../lib/utils';
import { X, RotateCcw } from 'lucide-react';

interface FilterPanelProps {
  onClose?: () => void;
}

export function FilterPanel({ onClose }: FilterPanelProps) {
  const {
    categoryId, setCategoryId,
    minPrice, maxPrice, setPriceRange,
    isKidFriendly, setKidFriendly,
    dangerLevels, toggleDangerLevel,
    availableOnly, setAvailableOnly,
    clearAll,
  } = useFilterStore();

  const hasActiveFilters = !!(
    categoryId || isKidFriendly !== null || dangerLevels.length || availableOnly || minPrice > 0 || maxPrice < 10000
  );

  return (
    <div className="bg-white rounded-card shadow-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-gray-900 text-base">Filters</h3>
        <div className="flex gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 text-xs text-primary hover:text-primary-dark font-medium"
            >
              <RotateCcw size={12} />
              Clear all
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Category</h4>
        <div className="flex flex-col gap-1.5">
          <button
            onClick={() => setCategoryId(null)}
            className={cn(
              'text-left px-3 py-2 rounded-lg text-sm transition-colors',
              !categoryId ? 'bg-primary-light text-primary font-medium' : 'text-gray-700 hover:bg-gray-50'
            )}
          >
            All Categories
          </button>
          {mockCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryId(cat.id === categoryId ? null : cat.id)}
              className={cn(
                'text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between',
                categoryId === cat.id
                  ? 'bg-primary-light text-primary font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              )}
            >
              <span>{cat.icon} {cat.name}</span>
              <span className="text-xs text-gray-400">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Price Range</h4>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setPriceRange(Number(e.target.value), maxPrice)}
            min={0}
            max={maxPrice}
            placeholder="Min"
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <span className="text-gray-400 text-sm">–</span>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setPriceRange(minPrice, Number(e.target.value))}
            min={minPrice}
            placeholder="Max"
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* Danger Level */}
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Danger Level</h4>
        <div className="flex flex-col gap-1.5">
          {[1, 2, 3, 4, 5].map((level) => {
            const labels = ['1 — Harmless', '2 — Low', '3 — Moderate', '4 — High', '5 — Extreme'];
            return (
              <label key={level} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={dangerLevels.includes(level)}
                  onChange={() => toggleDangerLevel(level)}
                  className="w-4 h-4 rounded accent-primary"
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900">
                  {labels[level - 1]}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Kid Friendly */}
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Kid Friendly</h4>
        <div className="flex gap-2">
          {[
            { value: null, label: 'All' },
            { value: true, label: 'Yes' },
            { value: false, label: 'No' },
          ].map(({ value, label }) => (
            <button
              key={String(value)}
              onClick={() => setKidFriendly(value)}
              className={cn(
                'flex-1 py-1.5 text-sm rounded-btn border transition-colors',
                isKidFriendly === value
                  ? 'bg-primary text-white border-primary'
                  : 'border-gray-200 text-gray-700 hover:border-primary/50'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-primary"
          />
          <span className="text-sm font-medium text-gray-700">Available only</span>
        </label>
      </div>
    </div>
  );
}
