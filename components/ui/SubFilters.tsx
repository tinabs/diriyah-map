'use client';

import { motion } from 'framer-motion';
import { useMapStore } from '@/store/useMapStore';

const eventFilters = [
  { value: 'all' as const, label: 'All Events' },
  { value: 'happening-now' as const, label: 'Happening Now' },
  { value: 'this-week' as const, label: 'This Week' },
  { value: 'this-month' as const, label: 'This Month' },
];

export default function SubFilters() {
  const {
    activeCategories,
    activeEventFilter,
    setEventFilter,
  } = useMapStore();

  const showEvents = activeCategories.includes('events');

  if (!showEvents) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
      className="mt-2"
    >
      <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
        {eventFilters.map((ef) => {
          const isActive = activeEventFilter === ef.value;
          return (
            <button
              key={ef.value}
              onClick={() => setEventFilter(ef.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[var(--diriyah-gold)] text-white'
                  : 'bg-white/90 text-[var(--diriyah-midnight)] backdrop-blur-sm'
              }`}
            >
              {ef.value === 'happening-now' && (
                <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1.5 animate-pulse" />
              )}
              {ef.label}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
