'use client';

import { POI, CATEGORY_CONFIG, zones } from '@/data/diriyah-pois';
import RatingStars from './RatingStars';
import { useMapStore } from '@/store/useMapStore';

interface POICardProps {
  poi: POI;
  compact?: boolean;
}

export default function POICard({ poi, compact = false }: POICardProps) {
  const { selectPOI, flyTo } = useMapStore();
  const config = CATEGORY_CONFIG[poi.category];
  const zoneName = zones.find((z) => z.id === poi.zone)?.name || '';

  const handleClick = () => {
    selectPOI(poi);
    flyTo(poi.lat, poi.lng, 18);
  };

  if (compact) {
    return (
      <button
        onClick={handleClick}
        className="flex-shrink-0 w-40 bg-[var(--diriyah-ivory)] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow text-left"
      >
        <div className="w-full h-24 bg-[var(--diriyah-sand)] relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poi.image} alt={poi.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="p-2">
          <p className="text-xs font-semibold text-[var(--diriyah-midnight)] truncate">{poi.name}</p>
          <p className="text-[10px] text-[var(--diriyah-muted)]">{zoneName}</p>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className="w-full flex gap-3 p-3 bg-[var(--diriyah-ivory)] rounded-xl shadow-sm hover:shadow-md transition-shadow text-left"
    >
      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[var(--diriyah-sand)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poi.image} alt={poi.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-sm">{config.icon}</span>
          <p className="text-sm font-semibold text-[var(--diriyah-midnight)] truncate">{poi.name}</p>
        </div>
        {poi.rating && <RatingStars rating={poi.rating} size={12} />}
        <p className="text-xs text-[var(--diriyah-muted)] mt-0.5">{zoneName}</p>
        <p className="text-xs text-[var(--diriyah-midnight)] mt-1 line-clamp-1">{poi.description}</p>
      </div>
    </button>
  );
}
