'use client';

import { useCallback } from 'react';
import { AdvancedMarker } from '@vis.gl/react-google-maps';
import { motion } from 'framer-motion';
import { POI, CATEGORY_CONFIG } from '@/data/diriyah-pois';
import { useMapStore } from '@/store/useMapStore';

interface CustomMarkerProps {
  poi: POI;
}

const categoryStyles: Record<string, { bg: string; shape: string }> = {
  destinations: { bg: 'bg-[#C9A96E]', shape: 'clip-hexagon' },
  dining: { bg: 'bg-[#C4956A]', shape: 'rounded-full' },
  shopping: { bg: 'bg-[#D4C5A9]', shape: 'rounded-full' },
  experiences: { bg: 'bg-[#2A7B6F]', shape: 'rounded-full' },
  events: { bg: 'bg-[#C9A96E]', shape: 'rounded-full' },
};

export default function CustomMarker({ poi }: CustomMarkerProps) {
  const { selectPOI, hoveredPOI, setHoveredPOI, selectedPOI, flyTo } = useMapStore();
  const config = CATEGORY_CONFIG[poi.category];
  const style = categoryStyles[poi.category];
  const isHovered = hoveredPOI === poi.id;
  const isSelected = selectedPOI?.id === poi.id;
  const isEvent = poi.category === 'events';
  const isHappeningNow = isEvent && poi.eventStatus === 'happening-now';

  const handleClick = useCallback(() => {
    selectPOI(poi);
    flyTo(poi.lat, poi.lng, 18);
  }, [poi, selectPOI, flyTo]);

  return (
    <AdvancedMarker
      position={{ lat: poi.lat, lng: poi.lng }}
      onClick={handleClick}
      zIndex={isSelected ? 100 : isHovered ? 50 : poi.featured ? 10 : 1}
    >
      <div
        className="relative cursor-pointer"
        onMouseEnter={() => setHoveredPOI(poi.id)}
        onMouseLeave={() => setHoveredPOI(null)}
      >
        {/* Pulsing ring for selected */}
        {isSelected && (
          <div className="absolute -inset-2 rounded-full border-2 border-[var(--diriyah-gold)] animate-ping opacity-50" />
        )}

        {/* Pulsing green ring for happening-now events */}
        {isHappeningNow && !isSelected && (
          <div className="absolute -inset-1.5 rounded-full border-2 border-green-400 animate-pulse" />
        )}

        {/* Featured ring */}
        {poi.featured && !isSelected && (
          <div className="absolute -inset-1 rounded-full border-2 border-[var(--diriyah-gold)] opacity-60" />
        )}

        {/* Marker body */}
        <motion.div
          animate={{ scale: isHovered || isSelected ? 1.15 : 1 }}
          transition={{ duration: 0.2 }}
          className={`relative flex items-center justify-center shadow-lg ${style.shape} ${
            poi.featured ? 'w-11 h-11' : 'w-9 h-9'
          } ${style.bg}`}
          style={{
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
          }}
        >
          <span className={poi.featured ? 'text-lg' : 'text-sm'}>{config.icon}</span>
        </motion.div>

        {/* Tooltip on hover */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[var(--diriyah-midnight)] text-white text-xs font-medium rounded-lg whitespace-nowrap shadow-lg"
          >
            {poi.name}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[var(--diriyah-midnight)]" />
          </motion.div>
        )}
      </div>
    </AdvancedMarker>
  );
}
