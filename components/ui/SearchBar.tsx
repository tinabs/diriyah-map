'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { useDebounce } from '@/hooks/useDebounce';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { CATEGORY_CONFIG, zones } from '@/data/diriyah-pois';

export default function SearchBar() {
  const {
    searchResults,
    isSearchOpen,
    setSearchQuery,
    setIsSearchOpen,
    selectPOI,
    flyTo,
  } = useMapStore();
  const isDesktop = useIsDesktop();
  const inputRef = useRef<HTMLInputElement>(null);
  const [localQuery, setLocalQuery] = useState('');
  const debouncedQuery = useDebounce(localQuery, 200);

  useEffect(() => {
    setSearchQuery(debouncedQuery);
  }, [debouncedQuery, setSearchQuery]);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSelect = (poiId: string) => {
    const poi = searchResults.find((r) => r.id === poiId);
    if (poi) {
      selectPOI(poi);
      flyTo(poi.lat, poi.lng, 18);
      setLocalQuery('');
      setIsSearchOpen(false);
    }
  };

  const handleClose = () => {
    setLocalQuery('');
    setIsSearchOpen(false);
  };

  // Mobile: floating search button
  if (!isDesktop && !isSearchOpen) {
    return (
      <button
        onClick={() => setIsSearchOpen(true)}
        className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-[var(--diriyah-ivory)] shadow-lg flex items-center justify-center hover:bg-[var(--diriyah-sand)] transition-colors"
        aria-label="Open search"
      >
        <Search size={20} className="text-[var(--diriyah-earth)]" />
      </button>
    );
  }

  // Mobile: full overlay
  if (!isDesktop && isSearchOpen) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 bg-[var(--diriyah-white)]"
      >
        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--diriyah-muted)]" />
              <input
                ref={inputRef}
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search restaurants, experiences..."
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] placeholder:text-[var(--diriyah-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--diriyah-earth)] text-sm"
              />
              {localQuery && (
                <button
                  onClick={() => setLocalQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label="Clear search"
                >
                  <X size={16} className="text-[var(--diriyah-muted)]" />
                </button>
              )}
            </div>
            <button
              onClick={handleClose}
              className="text-sm font-medium text-[var(--diriyah-earth)]"
            >
              Cancel
            </button>
          </div>
          {/* Results */}
          <div className="mt-4 space-y-1">
            {searchResults.length > 0
              ? searchResults.map((poi) => {
                  const config = CATEGORY_CONFIG[poi.category];
                  const zoneName = zones.find((z) => z.id === poi.zone)?.name || '';
                  return (
                    <button
                      key={poi.id}
                      onClick={() => handleSelect(poi.id)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--diriyah-ivory)] transition-colors text-left"
                    >
                      <span className="text-lg">{config.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--diriyah-midnight)] truncate">
                          {poi.name}
                        </p>
                        <p className="text-xs text-[var(--diriyah-muted)]">{zoneName}</p>
                      </div>
                    </button>
                  );
                })
              : localQuery.length > 0 && (
                  <div className="text-center py-8">
                    <p className="text-sm text-[var(--diriyah-muted)]">
                      No results found for &ldquo;{localQuery}&rdquo;
                    </p>
                    <p className="text-xs text-[var(--diriyah-muted)] mt-1">
                      Try browsing by category
                    </p>
                  </div>
                )}
          </div>
        </div>
      </motion.div>
    );
  }

  // Desktop: inline search in sidebar
  return (
    <div className="relative">
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--diriyah-muted)]" />
        <input
          ref={inputRef}
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Search Diriyah..."
          className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] placeholder:text-[var(--diriyah-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--diriyah-earth)] text-sm border border-[var(--diriyah-sand)]"
        />
        {localQuery && (
          <button
            onClick={() => setLocalQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2"
            aria-label="Clear search"
          >
            <X size={16} className="text-[var(--diriyah-muted)]" />
          </button>
        )}
      </div>
      <AnimatePresence>
        {searchResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[var(--diriyah-sand)] overflow-hidden z-50 max-h-80 overflow-y-auto"
          >
            {searchResults.map((poi) => {
              const config = CATEGORY_CONFIG[poi.category];
              const zoneName = zones.find((z) => z.id === poi.zone)?.name || '';
              return (
                <button
                  key={poi.id}
                  onClick={() => handleSelect(poi.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--diriyah-ivory)] transition-colors text-left border-b border-[var(--diriyah-sand)] last:border-0"
                >
                  <span className="text-base">{config.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--diriyah-midnight)] truncate">
                      {poi.name}
                    </p>
                    <p className="text-xs text-[var(--diriyah-muted)]">{zoneName}</p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      {localQuery.length > 0 && searchResults.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[var(--diriyah-sand)] p-4 text-center z-50">
          <p className="text-sm text-[var(--diriyah-muted)]">
            No results for &ldquo;{localQuery}&rdquo;
          </p>
          <p className="text-xs text-[var(--diriyah-muted)] mt-1">Try browsing by category</p>
        </div>
      )}
    </div>
  );
}
