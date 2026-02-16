'use client';

import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { useEffect, useRef } from 'react';
import { zones } from '@/data/diriyah-pois';
import { useMapStore } from '@/store/useMapStore';

export default function ZoneOverlay() {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const polygonsRef = useRef<google.maps.Polygon[]>([]);
  const labelsRef = useRef<google.maps.Marker[]>([]);
  const { setSelectedZone, flyTo } = useMapStore();

  useEffect(() => {
    if (!map || !mapsLib) return;

    // Clean up previous
    polygonsRef.current.forEach((p) => p.setMap(null));
    labelsRef.current.forEach((l) => l.setMap(null));
    polygonsRef.current = [];
    labelsRef.current = [];

    zones.forEach((zone) => {
      const { north, south, east, west } = zone.bounds;
      const paths = [
        { lat: north, lng: west },
        { lat: north, lng: east },
        { lat: south, lng: east },
        { lat: south, lng: west },
      ];

      const polygon = new google.maps.Polygon({
        paths,
        fillColor: zone.color,
        fillOpacity: 0.08,
        strokeColor: zone.color,
        strokeOpacity: 0.4,
        strokeWeight: 2,
        map,
        clickable: true,
        zIndex: 1,
      });

      // Dashed effect via stroke pattern doesn't exist in Polygon API,
      // but we can use a subtle solid line which still looks clean
      polygon.addListener('click', () => {
        setSelectedZone(zone);
        flyTo(zone.center.lat, zone.center.lng, 18);
      });

      polygon.addListener('mouseover', () => {
        polygon.setOptions({ fillOpacity: 0.15 });
      });

      polygon.addListener('mouseout', () => {
        polygon.setOptions({ fillOpacity: 0.08 });
      });

      polygonsRef.current.push(polygon);

      // Zone label
      const label = new google.maps.Marker({
        position: zone.center,
        map,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 0,
        },
        label: {
          text: zone.name,
          color: zone.color,
          fontSize: '12px',
          fontWeight: '600',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
        },
        clickable: false,
        zIndex: 2,
      });

      labelsRef.current.push(label);
    });

    return () => {
      polygonsRef.current.forEach((p) => p.setMap(null));
      labelsRef.current.forEach((l) => l.setMap(null));
    };
  }, [map, mapsLib, setSelectedZone, flyTo]);

  return null;
}
