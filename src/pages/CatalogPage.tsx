import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { mockDinosaurs } from '../data/mockData';
import { useFilterStore } from '../stores/filterStore';
import { useDebounce } from '../hooks/useDebounce';
import { DinoCard } from '../components/DinoCard';
import { FilterPanel } from '../components/FilterPanel';
import { SearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';
import { DinoCardSkeleton } from '../components/skeletons/DinoCardSkeleton';
import { InquiryModal } from '../components/InquiryModal';
import { SEOHead } from '../components/SEOHead';
import type { Dinosaur } from '../types';

const sortOptions = [
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'newest', label: 'Newest' },
];

export function CatalogPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const filters = useFilterStore();
  const [localSearch, setLocalSearch] = useState(filters.search || initialSearch);
  const debouncedSearch = useDebounce(localSearch, 300);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDino, setSelectedDino] = useState<Dinosaur | null>(null);
  const [isLoading] = useState(false);

  const handleSearch = (v: string) => {
    setLocalSearch(v);
    filters.setSearch(v);
  };

  const filtered = useMemo(() => {
    let list = [...mockDinosaurs];

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter((d) =>
        d.name.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q) ||
        d.tags.some((t) => t.includes(q))
      );
    }
    if (filters.categoryId) list = list.filter((d) => d.categoryId === filters.categoryId);
    if (filters.isKidFriendly !== null) list = list.filter((d) => d.isKidFriendly === filters.isKidFriendly);
    if (filters.dangerLevels.length) list = list.filter((d) => filters.dangerLevels.includes(d.dangerLevel));
    if (filters.availableOnly) list = list.filter((d) => d.availability);
    list = list.filter((d) => d.priceFrom >= filters.minPrice && d.priceFrom <= filters.maxPrice);

    switch (filters.sortBy) {
      case 'price_asc': list.sort((a, b) => a.priceFrom - b.priceFrom); break;
      case 'price_desc': list.sort((a, b) => b.priceFrom - a.priceFrom); break;
      case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'newest': list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
      default: list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)); break;
    }

    return list;
  }, [debouncedSearch, filters]);

  const handleQuote = (dino: Dinosaur) => {
    setSelectedDino(dino);
    setModalOpen(true);
  };

  return (
    <>
      <SEOHead title="Dinosaur Catalog" description="Browse our full catalog of rentable dinosaurs." />
      <div className="min-h-screen bg-bg-page pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-dark to-primary py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-extrabold text-white mb-2"
            >
              Dinosaur Catalog
            </motion.h1>
            <p className="text-white/70">Browse {mockDinosaurs.length} prehistoric creatures for rent</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="sticky top-24">
                <FilterPanel />
              </div>
            </aside>

            {/* Main */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <SearchBar
                  value={localSearch}
                  onChange={handleSearch}
                  className="flex-1 min-w-[200px]"
                />

                {/* Sort */}
                <div className="relative">
                  <select
                    value={filters.sortBy}
                    onChange={(e) => filters.setSortBy(e.target.value as any)}
                    className="appearance-none pl-3 pr-8 py-2.5 text-sm bg-white border border-gray-200 rounded-btn focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Mobile filter */}
                <button
                  onClick={() => setFilterSheetOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-btn text-sm font-medium text-gray-700 hover:border-primary transition-colors"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>

                <span className="text-sm text-gray-500 ml-auto">
                  <span className="font-semibold text-gray-900">{filtered.length}</span> results
                </span>
              </div>

              {/* Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <DinoCardSkeleton key={i} />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <EmptyState
                  icon="🦕"
                  title="No dinosaurs found"
                  description="Try adjusting your filters or search terms."
                  action={{ label: 'Clear Filters', onClick: filters.clearAll }}
                />
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  <AnimatePresence>
                    {filtered.map((dino) => (
                      <motion.div
                        key={dino.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <DinoCard dinosaur={dino} onQuote={handleQuote} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {filterSheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50"
              onClick={() => setFilterSheetOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-80 bg-bg-page overflow-y-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
                <span className="font-bold text-gray-900">Filters</span>
                <button onClick={() => setFilterSheetOpen(false)}>
                  <X size={22} className="text-gray-500" />
                </button>
              </div>
              <div className="p-4">
                <FilterPanel onClose={() => setFilterSheetOpen(false)} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedDino(null); }}
        dinosaurId={selectedDino?.id}
        dinosaurName={selectedDino?.name}
      />
    </>
  );
}
