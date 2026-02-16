'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { X, Clock, Heart, Share2, ExternalLink } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { CATEGORY_CONFIG, zones, pois } from '@/data/diriyah-pois';
import POICard from './POICard';
import { getDirectionsUrl } from '@/lib/utils';

type SnapPoint = 'closed' | 'peek' | 'half' | 'full';

function getSnapHeight(snap: SnapPoint): string {
  switch (snap) {
    case 'closed': return '0vh';
    case 'peek': return '30vh';
    case 'half': return '55vh';
    case 'full': return '90vh';
  }
}

export default function BottomSheet() {
  const { selectedPOI, bottomSheetSnap, selectPOI, setBottomSheetSnap } = useMapStore();
  const contentRef = useRef<HTMLDivElement>(null);
  const [dragStartSnap, setDragStartSnap] = useState<SnapPoint>('peek');

  const handleClose = useCallback(() => {
    setBottomSheetSnap('closed');
    setTimeout(() => selectPOI(null), 300);
  }, [selectPOI, setBottomSheetSnap]);

  // Reset to peek when a new POI is selected
  useEffect(() => {
    if (selectedPOI) {
      setBottomSheetSnap('peek');
    }
  }, [selectedPOI?.id, setBottomSheetSnap, selectedPOI]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const velocity = info.velocity.y;
    const offsetY = info.offset.y;

    // Swipe down fast → go down one snap
    if (velocity > 300 || offsetY > 80) {
      if (dragStartSnap === 'full') setBottomSheetSnap('half');
      else if (dragStartSnap === 'half') setBottomSheetSnap('peek');
      else handleClose();
      return;
    }
    // Swipe up fast → go up one snap
    if (velocity < -300 || offsetY < -80) {
      if (dragStartSnap === 'peek') setBottomSheetSnap('half');
      else if (dragStartSnap === 'half') setBottomSheetSnap('full');
      return;
    }
    // Rubber-band back to current snap
    setBottomSheetSnap(dragStartSnap);
  };

  if (!selectedPOI) return null;

  const config = CATEGORY_CONFIG[selectedPOI.category];
  const zoneName = zones.find((z) => z.id === selectedPOI.zone)?.name || '';
  const nearbyPOIs = pois
    .filter((p) => p.zone === selectedPOI.zone && p.id !== selectedPOI.id)
    .slice(0, 4);

  const isOpen = bottomSheetSnap !== 'closed';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="bottom-sheet"
          initial={{ height: '0vh' }}
          animate={{ height: getSnapHeight(bottomSheetSnap) }}
          exit={{ height: '0vh' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.3}
          onDragStart={() => setDragStartSnap(bottomSheetSnap)}
          onDragEnd={handleDragEnd}
          className="fixed inset-x-0 bottom-0 z-40 bg-[var(--diriyah-white)] rounded-t-3xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Drag handle */}
          <div className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing flex-shrink-0">
            <div className="w-10 h-1 rounded-full bg-[var(--diriyah-muted)] opacity-40" />
          </div>

          {/* Close */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-4 z-10 w-8 h-8 rounded-full bg-[var(--diriyah-ivory)] flex items-center justify-center"
            aria-label="Close"
          >
            <X size={16} className="text-[var(--diriyah-midnight)]" />
          </button>

          <div ref={contentRef} className="flex-1 overflow-y-auto px-5 pb-8">
            {/* Hero image */}
            <div className="w-full h-44 rounded-2xl overflow-hidden bg-[var(--diriyah-sand)] mb-4 flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selectedPOI.image} alt={selectedPOI.name} className="w-full h-full object-cover" />
            </div>

            {/* Name */}
            <h2 className="font-heading text-xl font-bold text-[var(--diriyah-midnight)]">
              {selectedPOI.name}
            </h2>

            {/* Pills */}
            <div className="flex items-center gap-2 mt-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: config.color }}
              >
                {config.icon} {config.label}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--diriyah-sand)] text-[var(--diriyah-earth)]">
                {zoneName}
              </span>
            </div>

            {/* Description */}
            <p className="mt-3 text-sm text-[var(--diriyah-midnight)] leading-relaxed">
              {selectedPOI.description}
            </p>

            {/* Hours */}
            {selectedPOI.hours && (
              <div className="flex items-center gap-2 mt-3">
                <Clock size={14} className="text-[var(--diriyah-muted)]" />
                <span className="text-sm text-[var(--diriyah-muted)]">{selectedPOI.hours}</span>
              </div>
            )}

            {/* Tags */}
            {selectedPOI.tags && selectedPOI.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {selectedPOI.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full text-xs bg-[var(--diriyah-ivory)] text-[var(--diriyah-earth)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-2 mt-4">
              <a
                href={getDirectionsUrl(selectedPOI.lat, selectedPOI.lng, selectedPOI.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[var(--diriyah-ivory)] text-sm font-medium"
              >
                <ExternalLink size={14} />
                Open in Google Maps
              </a>
              <button className="px-3 py-2.5 rounded-xl bg-[var(--diriyah-ivory)]" aria-label="Save">
                <Heart size={14} />
              </button>
              <button className="px-3 py-2.5 rounded-xl bg-[var(--diriyah-ivory)]" aria-label="Share">
                <Share2 size={14} />
              </button>
            </div>

            {/* CTA */}
            {selectedPOI.category === 'dining' && (
              <button className="w-full mt-4 py-3 rounded-xl bg-[var(--diriyah-gold)] text-white font-semibold text-sm">
                Reserve a Table
              </button>
            )}
            {selectedPOI.category === 'experiences' && (
              <button className="w-full mt-4 py-3 rounded-xl bg-[var(--diriyah-gold)] text-white font-semibold text-sm">
                Book Now {selectedPOI.tags?.find((t) => t.startsWith('SAR')) ? `— ${selectedPOI.tags.find((t) => t.startsWith('SAR'))}` : ''}
              </button>
            )}
            {selectedPOI.category === 'events' && (
              <div className="mt-4">
                {selectedPOI.eventStatus && (
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${
                      selectedPOI.eventStatus === 'happening-now'
                        ? 'bg-green-100 text-green-700'
                        : selectedPOI.eventStatus === 'upcoming'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {selectedPOI.eventStatus === 'happening-now' && (
                      <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-1.5 animate-pulse" />
                    )}
                    {selectedPOI.eventStatus === 'happening-now'
                      ? 'Happening Now'
                      : selectedPOI.eventStatus === 'upcoming'
                      ? 'Upcoming'
                      : 'Sold Out'}
                  </span>
                )}
                <button
                  disabled={selectedPOI.eventStatus === 'sold-out'}
                  className={`w-full py-3 rounded-xl font-semibold text-sm ${
                    selectedPOI.eventStatus === 'sold-out'
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-[var(--diriyah-gold)] text-white'
                  }`}
                >
                  {selectedPOI.eventStatus === 'sold-out' ? 'Sold Out' : 'Get Tickets'}
                </button>
              </div>
            )}

            {/* Nearby */}
            {nearbyPOIs.length > 0 && (
              <div className="mt-5">
                <h3 className="text-sm font-semibold text-[var(--diriyah-midnight)] mb-2">
                  Nearby in {zoneName}
                </h3>
                <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
                  {nearbyPOIs.map((p) => (
                    <POICard key={p.id} poi={p} compact />
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
