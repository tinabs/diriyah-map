'use client';

import { useMap } from '@vis.gl/react-google-maps';
import { Plus, Minus, LocateFixed } from 'lucide-react';

export default function MapControls() {
  const map = useMap();

  const handleZoomIn = () => {
    if (map) map.setZoom((map.getZoom() || 16) + 1);
  };

  const handleZoomOut = () => {
    if (map) map.setZoom((map.getZoom() || 16) - 1);
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (map) {
            map.panTo({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            map.setZoom(17);
          }
        },
        () => {
          // Silently fail
        }
      );
    }
  };

  return (
    <div className="absolute bottom-24 right-4 z-20 flex flex-col gap-2 lg:bottom-8">
      <button
        onClick={handleLocateMe}
        className="w-10 h-10 rounded-xl bg-[var(--diriyah-ivory)] shadow-lg flex items-center justify-center hover:bg-[var(--diriyah-sand)] transition-colors"
        aria-label="Locate me"
      >
        <LocateFixed size={18} className="text-[var(--diriyah-earth)]" />
      </button>
      <div className="flex flex-col rounded-xl overflow-hidden shadow-lg">
        <button
          onClick={handleZoomIn}
          className="w-10 h-10 bg-[var(--diriyah-ivory)] flex items-center justify-center hover:bg-[var(--diriyah-sand)] transition-colors border-b border-[var(--diriyah-sand)]"
          aria-label="Zoom in"
        >
          <Plus size={18} className="text-[var(--diriyah-earth)]" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-10 h-10 bg-[var(--diriyah-ivory)] flex items-center justify-center hover:bg-[var(--diriyah-sand)] transition-colors"
          aria-label="Zoom out"
        >
          <Minus size={18} className="text-[var(--diriyah-earth)]" />
        </button>
      </div>
    </div>
  );
}
