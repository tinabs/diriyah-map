'use client';

import { motion } from 'framer-motion';
import { X, Clock, Heart, Share2, ExternalLink } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { CATEGORY_CONFIG, zones, pois } from '@/data/diriyah-pois';
import POICard from './POICard';
import { getDirectionsUrl } from '@/lib/utils';

export default function POIDetailPanel() {
  const { selectedPOI, selectPOI } = useMapStore();

  if (!selectedPOI) return null;

  const config = CATEGORY_CONFIG[selectedPOI.category];
  const zoneName = zones.find((z) => z.id === selectedPOI.zone)?.name || '';
  const nearbyPOIs = pois
    .filter((p) => p.zone === selectedPOI.zone && p.id !== selectedPOI.id)
    .slice(0, 4);

  const getCTAButton = () => {
    if (selectedPOI.category === 'dining') {
      return (
        <button className="w-full py-3 rounded-xl bg-[var(--diriyah-gold)] text-white font-semibold text-sm hover:opacity-90 transition-opacity">
          Reserve a Table
        </button>
      );
    }
    if (selectedPOI.category === 'experiences') {
      const priceTag = selectedPOI.tags?.find((t) => t.startsWith('SAR'));
      return (
        <button className="w-full py-3 rounded-xl bg-[var(--diriyah-gold)] text-white font-semibold text-sm hover:opacity-90 transition-opacity">
          Book Now {priceTag ? `— ${priceTag}` : ''}
        </button>
      );
    }
    if (selectedPOI.category === 'events') {
      const statusLabel =
        selectedPOI.eventStatus === 'happening-now'
          ? 'Happening Now'
          : selectedPOI.eventStatus === 'upcoming'
          ? 'Upcoming'
          : selectedPOI.eventStatus === 'sold-out'
          ? 'Sold Out'
          : '';
      return (
        <div>
          {statusLabel && (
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
              {statusLabel}
            </span>
          )}
          <button
            disabled={selectedPOI.eventStatus === 'sold-out'}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-opacity ${
              selectedPOI.eventStatus === 'sold-out'
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-[var(--diriyah-gold)] text-white hover:opacity-90'
            }`}
          >
            {selectedPOI.eventStatus === 'sold-out' ? 'Sold Out' : 'Get Tickets'}
          </button>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="absolute top-0 right-0 h-full w-[400px] bg-[var(--diriyah-white)] shadow-2xl z-30 overflow-y-auto"
    >
      {/* Close button */}
      <button
        onClick={() => selectPOI(null)}
        className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm"
        aria-label="Close panel"
      >
        <X size={18} className="text-[var(--diriyah-midnight)]" />
      </button>

      {/* Hero image */}
      <div className="w-full h-56 bg-[var(--diriyah-sand)] relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={selectedPOI.image}
          alt={selectedPOI.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--diriyah-white)] to-transparent" />
      </div>

      {/* Content */}
      <div className="px-6 pb-8 -mt-6 relative">
        {/* Name */}
        <h2 className="font-heading text-2xl font-bold text-[var(--diriyah-midnight)]">
          {selectedPOI.name}
        </h2>

        {/* Category + Zone pills */}
        <div className="flex items-center gap-2 mt-2">
          <span
            className="px-3 py-1 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: config.color }}
          >
            {config.icon} {config.label}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--diriyah-sand)] text-[var(--diriyah-earth)]">
            {zoneName}
          </span>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm text-[var(--diriyah-midnight)] leading-relaxed">
          {selectedPOI.description}
        </p>

        {/* Hours */}
        {selectedPOI.hours && (
          <div className="flex items-center gap-2 mt-3">
            <Clock size={16} className="text-[var(--diriyah-muted)]" />
            <span className="text-sm text-[var(--diriyah-muted)]">{selectedPOI.hours}</span>
          </div>
        )}

        {/* Tags */}
        {selectedPOI.tags && selectedPOI.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {selectedPOI.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-xs bg-[var(--diriyah-ivory)] text-[var(--diriyah-earth)] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3 mt-5">
          <a
            href={getDirectionsUrl(selectedPOI.lat, selectedPOI.lng, selectedPOI.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] text-sm font-medium hover:bg-[var(--diriyah-sand)] transition-colors"
          >
            <ExternalLink size={16} />
            Open in Google Maps
          </a>
          <button
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] text-sm font-medium hover:bg-[var(--diriyah-sand)] transition-colors"
            aria-label="Save"
          >
            <Heart size={16} />
          </button>
          <button
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--diriyah-ivory)] text-[var(--diriyah-midnight)] text-sm font-medium hover:bg-[var(--diriyah-sand)] transition-colors"
            aria-label="Share"
          >
            <Share2 size={16} />
          </button>
        </div>

        {/* CTA */}
        <div className="mt-5">{getCTAButton()}</div>

        {/* Nearby */}
        {nearbyPOIs.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-[var(--diriyah-midnight)] mb-3">
              Nearby in {zoneName}
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {nearbyPOIs.map((p) => (
                <POICard key={p.id} poi={p} compact />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
