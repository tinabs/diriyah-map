'use client';

import { useEffect, useState, useCallback } from 'react';
import { useMap, AdvancedMarker } from '@vis.gl/react-google-maps';
import { POI } from '@/data/diriyah-pois';
import { useMapStore } from '@/store/useMapStore';
import CustomMarker from './CustomMarker';

const CLUSTER_ZOOM_THRESHOLD = 15;
const CLUSTER_RADIUS = 0.003; // degrees — groups markers within this radius

interface Cluster {
  id: string;
  center: { lat: number; lng: number };
  pois: POI[];
}

function clusterPOIs(pois: POI[]): Cluster[] {
  const clusters: Cluster[] = [];
  const assigned = new Set<string>();

  for (const poi of pois) {
    if (assigned.has(poi.id)) continue;

    const nearby = pois.filter(
      (p) =>
        !assigned.has(p.id) &&
        Math.abs(p.lat - poi.lat) < CLUSTER_RADIUS &&
        Math.abs(p.lng - poi.lng) < CLUSTER_RADIUS
    );

    nearby.forEach((p) => assigned.add(p.id));

    const avgLat = nearby.reduce((s, p) => s + p.lat, 0) / nearby.length;
    const avgLng = nearby.reduce((s, p) => s + p.lng, 0) / nearby.length;

    clusters.push({
      id: nearby.map((p) => p.id).join('-'),
      center: { lat: avgLat, lng: avgLng },
      pois: nearby,
    });
  }

  return clusters;
}

export default function MarkerCluster({ pois }: { pois: POI[] }) {
  const map = useMap();
  const { flyTo } = useMapStore();
  const [zoom, setZoom] = useState(16);

  const handleZoomChanged = useCallback(() => {
    if (map) {
      setZoom(map.getZoom() || 16);
    }
  }, [map]);

  useEffect(() => {
    if (!map) return;
    setZoom(map.getZoom() || 16);
    const listener = map.addListener('zoom_changed', handleZoomChanged);
    return () => google.maps.event.removeListener(listener);
  }, [map, handleZoomChanged]);

  const isClustered = zoom <= CLUSTER_ZOOM_THRESHOLD;

  if (!isClustered) {
    return (
      <>
        {pois.map((poi) => (
          <CustomMarker key={poi.id} poi={poi} />
        ))}
      </>
    );
  }

  const clusters = clusterPOIs(pois);

  return (
    <>
      {clusters.map((cluster) => {
        if (cluster.pois.length === 1) {
          return <CustomMarker key={cluster.pois[0].id} poi={cluster.pois[0]} />;
        }

        return (
          <AdvancedMarker
            key={cluster.id}
            position={cluster.center}
            onClick={() => flyTo(cluster.center.lat, cluster.center.lng, 17)}
            zIndex={20}
          >
            <div
              className="flex items-center justify-center rounded-full bg-[var(--diriyah-earth)] text-white font-semibold shadow-lg cursor-pointer hover:scale-110 transition-transform"
              style={{
                width: cluster.pois.length > 9 ? 44 : 38,
                height: cluster.pois.length > 9 ? 44 : 38,
                fontSize: cluster.pois.length > 9 ? 14 : 13,
                border: '3px solid var(--diriyah-ivory)',
              }}
            >
              {cluster.pois.length}
            </div>
          </AdvancedMarker>
        );
      })}
    </>
  );
}
