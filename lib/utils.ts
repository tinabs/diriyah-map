import { POI, Category, CuisineType, PriceLevel, SubCategory } from '@/data/diriyah-pois';

export function fuzzySearch(pois: POI[], query: string): POI[] {
  if (!query.trim()) return [];
  const lower = query.toLowerCase();
  return pois.filter((poi) => {
    const searchable = [
      poi.name,
      poi.description,
      poi.cuisineType,
      poi.zone,
      ...(poi.tags || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return searchable.includes(lower);
  });
}

export function filterPOIs(
  pois: POI[],
  categories: Category[],
  cuisines: CuisineType[],
  priceLevels: PriceLevel[],
  subCategories: SubCategory[],
  eventFilter: 'all' | 'happening-now' | 'this-week' | 'this-month',
  selectedZoneId: string | null
): POI[] {
  return pois.filter((poi) => {
    // Category filter
    if (categories.length > 0 && !categories.includes(poi.category)) return false;

    // Zone filter
    if (selectedZoneId && poi.zone !== selectedZoneId) return false;

    // Dining sub-filters
    if (poi.category === 'dining') {
      if (cuisines.length > 0 && poi.cuisineType && !cuisines.includes(poi.cuisineType)) return false;
      if (priceLevels.length > 0 && poi.priceLevel && !priceLevels.includes(poi.priceLevel)) return false;
      if (subCategories.length > 0 && poi.subCategory && !subCategories.includes(poi.subCategory)) return false;
    }

    // Event filter
    if (poi.category === 'events' && eventFilter !== 'all') {
      if (eventFilter === 'happening-now' && poi.eventStatus !== 'happening-now') return false;
      if (eventFilter === 'this-week') {
        // Show happening-now and upcoming within 7 days
        if (poi.eventStatus === 'past' || poi.eventStatus === 'sold-out') return false;
      }
      if (eventFilter === 'this-month') {
        if (poi.eventStatus === 'past') return false;
      }
    }

    return true;
  });
}

export function getPriceLevelDisplay(level: PriceLevel): string {
  return '₪'.repeat(level);
}

export function getCategoryColor(category: Category): string {
  const colors: Record<Category, string> = {
    destinations: '#C9A96E',
    dining: '#C4956A',
    shopping: '#D4C5A9',
    experiences: '#2A7B6F',
    events: '#C9A96E',
  };
  return colors[category];
}

export function getZoneName(zoneId: string, zones: { id: string; name: string }[]): string {
  return zones.find((z) => z.id === zoneId)?.name || zoneId;
}

export function getDirectionsUrl(lat: number, lng: number, name: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodeURIComponent(name)}`;
}
