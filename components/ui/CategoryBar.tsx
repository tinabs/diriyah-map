'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { Category, CATEGORY_CONFIG, pois } from '@/data/diriyah-pois';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import SubFilters from './SubFilters';

const categories: Category[] = ['destinations', 'dining', 'shopping', 'experiences', 'events'];

export default function CategoryBar() {
  const { activeCategories, toggleCategory, clearAllFilters } = useMapStore();
  const isDesktop = useIsDesktop();

  const getCategoryCount = (cat: Category) => {
    return pois.filter((p) => p.category === cat).length;
  };

  const hasActiveFilters = activeCategories.length > 0;
  const showDiningSubFilters = activeCategories.includes('dining');
  const showEventSubFilters = activeCategories.includes('events');

  if (isDesktop) return null; // Desktop uses sidebar

  return (
    <div className="absolute top-4 left-4 right-16 z-20">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const isActive = activeCategories.includes(cat);
          const count = getCategoryCount(cat);
          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 shadow-sm ${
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
            </motion.button>
          );
        })}
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1 px-3 py-2.5 rounded-full text-sm font-medium text-[var(--diriyah-earth)] bg-[var(--diriyah-ivory)] hover:bg-[var(--diriyah-sand)] whitespace-nowrap shadow-sm"
            aria-label="Clear all filters"
          >
            <X size={14} />
            Clear
          </button>
        )}
      </div>
      {(showDiningSubFilters || showEventSubFilters) && <SubFilters />}
    </div>
  );
}
