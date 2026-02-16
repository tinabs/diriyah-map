export const diriyahMapStyle: google.maps.MapTypeStyle[] = [
  // General geometry
  {
    featureType: 'all',
    elementType: 'geometry',
    stylers: [{ saturation: -40 }],
  },
  // Landscape — warm sand
  {
    featureType: 'landscape',
    elementType: 'geometry.fill',
    stylers: [{ color: '#F0E8D8' }],
  },
  {
    featureType: 'landscape.natural',
    elementType: 'geometry.fill',
    stylers: [{ color: '#EDE4D0' }],
  },
  // Water — subtle blue-grey
  {
    featureType: 'water',
    elementType: 'geometry.fill',
    stylers: [{ color: '#C4D4DC' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#8BA4B0' }],
  },
  // Roads — light beige/sand
  {
    featureType: 'road',
    elementType: 'geometry.fill',
    stylers: [{ color: '#FEFAF0' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#E0D6C2' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.fill',
    stylers: [{ color: '#F5ECD8' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#D4C5A9' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9A8C7A' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#FEFCF9' }],
  },
  // POI — hide all default
  {
    featureType: 'poi',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  // Keep parks subtle
  {
    featureType: 'poi.park',
    elementType: 'geometry.fill',
    stylers: [{ visibility: 'on' }, { color: '#D8E0C8' }],
  },
  // Transit — hide
  {
    featureType: 'transit',
    elementType: 'all',
    stylers: [{ visibility: 'off' }],
  },
  // Administrative labels
  {
    featureType: 'administrative',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#8B6F47' }],
  },
  {
    featureType: 'administrative',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#FEFCF9' }],
  },
  // Building footprints
  {
    featureType: 'landscape.man_made',
    elementType: 'geometry.fill',
    stylers: [{ color: '#E8DCC8' }],
  },
  {
    featureType: 'landscape.man_made',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#D4C5A9' }],
  },
];
