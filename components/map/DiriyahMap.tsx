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
import SearchBar from '../ui/SearchBar';
import ListView from '../ui/ListView';
import { useIsDesktop } from '@/hooks/useMediaQuery';

function MapContent() {
  const map = useMap();
  const { filteredPOIs, selectedPOI, selectPOI, flyToTarget, clearFlyTo } = useMapStore();

  // Handle fly-to animation
  useEffect(() => {
    if (map && flyToTarget) {
      map.panTo({ lat: flyToTarget.lat, lng: flyToTarget.lng });
      map.setZoom(flyToTarget.zoom);
      clearFlyTo();
    }
  }, [map, flyToTarget, clearFlyTo]);

  // Close panel on map click
  const handleMapClick = useCallback(() => {
    if (selectedPOI) {
      selectPOI(null);
    }
  }, [selectedPOI, selectPOI]);

  // Keyboard handler for Escape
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

      {/* Mobile: category pills + search */}
      {!isDesktop && <CategoryBar />}
      {!isDesktop && <SearchBar />}

      {/* Desktop: detail panel slides in from right */}
      <AnimatePresence>
        {isDesktop && isDetailPanelOpen && selectedPOI && <POIDetailPanel />}
      </AnimatePresence>

      {/* Mobile: bottom sheet */}
      {!isDesktop && selectedPOI && <BottomSheet />}

      {/* Mobile: list view toggle */}
      {!isDesktop && <ListView />}
    </div>
  );
}
