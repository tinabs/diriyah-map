'use client';

import { Map, List } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import POICard from './POICard';

export default function ListView() {
  const { viewMode, setViewMode, filteredPOIs } = useMapStore();

  return (
    <>
      {/* Toggle button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 lg:hidden">
        <button
          onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--diriyah-midnight)] text-white shadow-lg text-sm font-medium"
        >
          {viewMode === 'map' ? (
            <>
              <List size={16} />
              List View
            </>
          ) : (
            <>
              <Map size={16} />
              Map View
            </>
          )}
        </button>
      </div>

      {/* List view overlay */}
      {viewMode === 'list' && (
        <div className="absolute inset-0 z-20 bg-[var(--diriyah-white)] overflow-y-auto pt-20 pb-24 px-4 lg:hidden">
          <h2 className="text-lg font-heading font-bold text-[var(--diriyah-midnight)] mb-4">
            {filteredPOIs.length} Places
          </h2>
          <div className="space-y-3">
            {filteredPOIs.map((poi) => (
              <POICard key={poi.id} poi={poi} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
