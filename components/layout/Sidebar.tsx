'use client';

import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { Category, CATEGORY_CONFIG, pois, zones } from '@/data/diriyah-pois';
import SearchBar from '../ui/SearchBar';

const categories: Category[] = ['destinations', 'dining', 'shopping', 'experiences', 'events'];

export default function Sidebar() {
  const {
    filteredPOIs,
    selectedPOI,
    selectPOI,
    flyTo,
    isSidebarOpen,
    setSidebarOpen,
    selectedZone,
    setSelectedZone,
    activeCategories,
    toggleCategory,
    clearAllFilters,
    hoveredPOI,
    setHoveredPOI,
  } = useMapStore();

  const handleCardClick = (poi: typeof filteredPOIs[0]) => {
    selectPOI(poi);
    flyTo(poi.lat, poi.lng, 18);
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className={`fixed top-20 z-30 w-7 h-14 rounded-r-lg bg-[var(--diriyah-ivory)] shadow-md flex items-center justify-center hover:bg-[var(--diriyah-sand)] transition-all duration-300 ${
          isSidebarOpen ? 'left-[360px]' : 'left-0'
        }`}
        aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        {isSidebarOpen ? (
          <ChevronLeft size={14} className="text-[var(--diriyah-earth)]" />
        ) : (
          <ChevronRight size={14} className="text-[var(--diriyah-earth)]" />
        )}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isSidebarOpen ? 0 : -360 }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
        className="fixed top-0 left-0 h-full w-[360px] bg-[var(--diriyah-white)] border-r border-[var(--diriyah-sand)] z-20 flex flex-col shadow-lg"
      >
        {/* Header with logo + search + filters */}
        <div className="px-5 pt-5 pb-4">
          <SearchBar />

          {/* Category filter pills */}
          <div className="flex items-center gap-2 mt-3 overflow-x-auto scrollbar-hide">
            {activeCategories.length > 0 && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-[var(--diriyah-earth)] hover:bg-[var(--diriyah-sand)] whitespace-nowrap transition-colors"
                aria-label="Clear all filters"
              >
                <X size={12} />
                Clear
              </button>
            )}
            {categories.map((cat) => {
              const config = CATEGORY_CONFIG[cat];
              const isActive = activeCategories.includes(cat);
              const count = pois.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-[var(--diriyah-earth)] text-white shadow-sm'
                      : 'bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] hover:bg-[var(--diriyah-sand)]'
                  }`}
                  aria-label={`Filter by ${config.label}`}
                  aria-pressed={isActive}
                >
                  <span className="text-xs">{config.icon}</span>
                  <span>{config.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none ${
                      isActive ? 'bg-white/20' : 'bg-[var(--diriyah-sand)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Zone filter notice */}
        {selectedZone && (
          <div className="mx-4 mb-3 px-3 py-2 rounded-xl bg-[var(--diriyah-ivory)] flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--diriyah-earth)]">
              Viewing: {selectedZone.name}
            </span>
            <button
              onClick={() => setSelectedZone(null)}
              className="text-[var(--diriyah-muted)] hover:text-[var(--diriyah-earth)]"
              aria-label="Clear zone filter"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Card list */}
        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
          {filteredPOIs.map((poi) => {
            const config = CATEGORY_CONFIG[poi.category];
            const zoneName = zones.find((z) => z.id === poi.zone)?.name || '';
            const isActive = selectedPOI?.id === poi.id;
            const isHovered = hoveredPOI === poi.id;

            return (
              <button
                key={poi.id}
                onClick={() => handleCardClick(poi)}
                onMouseEnter={() => setHoveredPOI(poi.id)}
                onMouseLeave={() => setHoveredPOI(null)}
                className={`w-full flex gap-3 p-3 rounded-xl text-left transition-all duration-200 group ${
                  isActive
                    ? 'bg-[var(--diriyah-earth)]/10 ring-2 ring-[var(--diriyah-earth)] shadow-md'
                    : isHovered
                    ? 'bg-[var(--diriyah-sand)]/70 shadow-md ring-1 ring-[var(--diriyah-earth)]/30'
                    : 'bg-[var(--diriyah-ivory)] hover:bg-[var(--diriyah-sand)]/50 hover:shadow-sm'
                }`}
              >
                {/* Thumbnail */}
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[var(--diriyah-sand)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={poi.image}
                    alt={poi.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">{config.icon}</span>
                    <p className="text-sm font-semibold text-[var(--diriyah-midnight)] truncate">
                      {poi.name}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 mt-1 text-[var(--diriyah-muted)]">
                    <MapPin size={10} className="flex-shrink-0" />
                    <span className="text-[11px]">{zoneName}</span>
                  </div>

                  <p className="text-xs text-[var(--diriyah-muted)] mt-1 line-clamp-1">
                    {poi.description}
                  </p>

                  {/* Event status badge */}
                  {poi.eventStatus === 'happening-now' && (
                    <span className="inline-flex items-center mt-1 text-[10px] font-medium text-green-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1 animate-pulse" />
                      Happening Now
                    </span>
                  )}
                </div>
              </button>
            );
          })}

          {filteredPOIs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-sm text-[var(--diriyah-muted)]">No places match your filters</p>
              <p className="text-xs text-[var(--diriyah-muted)] mt-1">Try adjusting your filters above</p>
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
}
