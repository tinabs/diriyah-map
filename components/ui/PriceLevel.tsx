'use client';

import { PriceLevel as PriceLevelType } from '@/data/diriyah-pois';

interface PriceLevelProps {
  level: PriceLevelType;
}

export default function PriceLevel({ level }: PriceLevelProps) {
  return (
    <span className="text-sm font-medium tracking-wider">
      {[1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={i <= level ? 'text-[var(--diriyah-earth)]' : 'text-[var(--diriyah-muted)] opacity-30'}
        >
          SAR
          {i < 4 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
