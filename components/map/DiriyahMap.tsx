'use client';

import { useEffect, useCallback } from 'react';
import { APIProvider, Map, useMap } from '@vis.gl/react-google-maps';
import { AnimatePresence } from 'framer-motion';
import { useMapStore } from '@/store/useMapStore';
import { DIRIYAH_CENTER, DEFAULT_ZOOM } from '@/data/diriyah-pois';
import { diriyahMapStyle } from '@/lib/map-styles';
import ZoneOverlay from './ZoneOverlay';
import MapControls from './MapControls';
import MarkerCluster from './MarkerCluster';
import POIDetailPanel from '../ui/POIDetailPanel';
import BottomSheet from '../ui/BottomSheet';
import CategoryBar from '../ui/CategoryBar';
import MobileSearchBar from '../ui/MobileSearchBar';
import ListView from '../ui/ListView';
import { useIsDesktop } from '@/hooks/useMediaQuery';

function MapContent() {
  const map = useMap();
  const { filteredPOIs, selectedPOI, selectPOI, flyToTarget, clearFlyTo } = useMapStore();

  useEffect(() => {
    if (map && flyToTarget) {
      map.panTo({ lat: flyToTarget.lat, lng: flyToTarget.lng });
      map.setZoom(flyToTarget.zoom);
      clearFlyTo();
    }
  }, [map, flyToTarget, clearFlyTo]);

  const handleMapClick = useCallback(() => {
    if (selectedPOI) {
      selectPOI(null);
    }
  }, [selectedPOI, selectPOI]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedPOI) {
        selectPOI(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedPOI, selectPOI]);

  return (
    <>
      <Map
        defaultCenter={DIRIYAH_CENTER}
        defaultZoom={DEFAULT_ZOOM}
        mapId="diriyah-map"
        gestureHandling="greedy"
        disableDefaultUI
        onClick={handleMapClick}
        styles={diriyahMapStyle}
        className="w-full h-full"
      >
        <ZoneOverlay />
        <MarkerCluster pois={filteredPOIs} />
      </Map>
      <MapControls />
    </>
  );
}

export default function DiriyahMap() {
  const { selectedPOI, isDetailPanelOpen } = useMapStore();
  const isDesktop = useIsDesktop();
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  return (
    <div className="relative w-full h-full">
      <APIProvider apiKey={apiKey}>
        <MapContent />
      </APIProvider>

      {/* Mobile: search + filters stacked at top */}
      {!isDesktop && (
        <div className="absolute top-0 left-0 right-0 z-20 px-4 pt-3 pb-2 flex flex-col gap-2 bg-[var(--diriyah-white)]/80 backdrop-blur-md">
          <MobileSearchBar />
          <CategoryBar />
        </div>
      )}

      {/* Desktop: detail panel slides in from right */}
      <AnimatePresence>
        {isDesktop && isDetailPanelOpen && selectedPOI && <POIDetailPanel />}
      </AnimatePresence>

      {/* Mobile: bottom sheet */}
      {!isDesktop && <BottomSheet />}

      {/* Mobile: list view toggle */}
      {!isDesktop && !selectedPOI && <ListView />}
    </div>
  );
}
