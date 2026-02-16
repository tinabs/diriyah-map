'use client';

import { X } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { Category, CATEGORY_CONFIG, pois } from '@/data/diriyah-pois';
import SubFilters from '../ui/SubFilters';

const categories: Category[] = ['destinations', 'dining', 'shopping', 'experiences', 'events'];

export default function TopFilterBar() {
  const { activeCategories, toggleCategory, clearAllFilters } = useMapStore();

  const getCategoryCount = (cat: Category) => pois.filter((p) => p.category === cat).length;

  const hasActiveFilters = activeCategories.length > 0;
  const showSubFilters =
    activeCategories.includes('dining') || activeCategories.includes('events');

  return (
    <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
      <div className="pointer-events-auto bg-[var(--diriyah-white)]/90 backdrop-blur-md border-b border-[var(--diriyah-sand)]/60 px-5 py-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => {
            const config = CATEGORY_CONFIG[cat];
            const isActive = activeCategories.includes(cat);
            const count = getCategoryCount(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--diriyah-earth)] text-white shadow-md'
                    : 'bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] hover:bg-[var(--diriyah-sand)]'
                }`}
                aria-label={`Filter by ${config.label}`}
                aria-pressed={isActive}
              >
                <span>{config.icon}</span>
                <span>{config.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20' : 'bg-[var(--diriyah-sand)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium text-[var(--diriyah-earth)] hover:bg-[var(--diriyah-sand)] whitespace-nowrap transition-colors"
              aria-label="Clear all filters"
            >
              <X size={14} />
              Clear
            </button>
          )}
        </div>

        {/* Sub-filters row */}
        {showSubFilters && (
          <div className="mt-2">
            <SubFilters />
          </div>
        )}
      </div>
    </div>
  );
}
