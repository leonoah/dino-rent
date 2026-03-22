import { create } from 'zustand';
import type { FilterValues } from '../types';

interface FilterStore extends FilterValues {
  setSearch: (v: string) => void;
  setCategoryId: (v: string | null) => void;
  setPriceRange: (min: number, max: number) => void;
  setKidFriendly: (v: boolean | null) => void;
  toggleDangerLevel: (level: number) => void;
  setAvailableOnly: (v: boolean) => void;
  setSortBy: (v: FilterValues['sortBy']) => void;
  clearAll: () => void;
}

const defaultFilters: FilterValues = {
  search: '',
  categoryId: null,
  minPrice: 0,
  maxPrice: 10000,
  isKidFriendly: null,
  dangerLevels: [],
  availableOnly: false,
  sortBy: 'popularity',
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...defaultFilters,
  setSearch: (search) => set({ search }),
  setCategoryId: (categoryId) => set({ categoryId }),
  setPriceRange: (minPrice, maxPrice) => set({ minPrice, maxPrice }),
  setKidFriendly: (isKidFriendly) => set({ isKidFriendly }),
  toggleDangerLevel: (level) =>
    set((s) => ({
      dangerLevels: s.dangerLevels.includes(level)
        ? s.dangerLevels.filter((l) => l !== level)
        : [...s.dangerLevels, level],
    })),
  setAvailableOnly: (availableOnly) => set({ availableOnly }),
  setSortBy: (sortBy) => set({ sortBy }),
  clearAll: () => set(defaultFilters),
}));
