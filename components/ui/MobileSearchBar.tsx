'use client';

import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { useDebounce } from '@/hooks/useDebounce';
import { CATEGORY_CONFIG, zones } from '@/data/diriyah-pois';

export default function MobileSearchBar() {
  const { searchResults, setSearchQuery, selectPOI, flyTo } = useMapStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const [localQuery, setLocalQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const debouncedQuery = useDebounce(localQuery, 200);

  useEffect(() => {
    setSearchQuery(debouncedQuery);
  }, [debouncedQuery, setSearchQuery]);

  const handleSelect = (poiId: string) => {
    const poi = searchResults.find((r) => r.id === poiId);
    if (poi) {
      selectPOI(poi);
      flyTo(poi.lat, poi.lng, 18);
      setLocalQuery('');
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const showResults = isFocused && localQuery.length > 0;

  return (
    <div className="relative">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--diriyah-muted)]" />
        <input
          ref={inputRef}
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search Diriyah..."
          className="w-full pl-9 pr-9 py-2 rounded-xl bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] placeholder:text-[var(--diriyah-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--diriyah-earth)] text-sm"
        />
        {localQuery && (
          <button
            onClick={() => { setLocalQuery(''); inputRef.current?.focus(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2"
            aria-label="Clear search"
          >
            <X size={14} className="text-[var(--diriyah-muted)]" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-xl shadow-lg border border-[var(--diriyah-sand)] overflow-hidden z-50 max-h-64 overflow-y-auto"
          >
            {searchResults.length > 0
              ? searchResults.map((poi) => {
                  const config = CATEGORY_CONFIG[poi.category];
                  const zoneName = zones.find((z) => z.id === poi.zone)?.name || '';
                  return (
                    <button
                      key={poi.id}
                      onMouseDown={() => handleSelect(poi.id)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--diriyah-ivory)] transition-colors text-left border-b border-[var(--diriyah-sand)] last:border-0"
                    >
                      <span className="text-sm">{config.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--diriyah-midnight)] truncate">
                          {poi.name}
                        </p>
                        <p className="text-[11px] text-[var(--diriyah-muted)]">{zoneName}</p>
                      </div>
                    </button>
                  );
                })
              : (
                  <div className="p-4 text-center">
                    <p className="text-sm text-[var(--diriyah-muted)]">
                      No results for &ldquo;{localQuery}&rdquo;
                    </p>
                  </div>
                )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
