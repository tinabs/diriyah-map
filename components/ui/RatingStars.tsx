'use client';

import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  size?: number;
}

export default function RatingStars({ rating, size = 16 }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating)
              ? 'fill-[var(--diriyah-gold)] text-[var(--diriyah-gold)]'
              : 'text-[var(--diriyah-muted)]'
          }
        />
      ))}
      <span className="ml-1 text-sm font-medium text-[var(--diriyah-midnight)]">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
