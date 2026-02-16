'use client';

import { create } from 'zustand';
import { POI, Category, CuisineType, PriceLevel, SubCategory, Zone, pois } from '@/data/diriyah-pois';
import { fuzzySearch, filterPOIs } from '@/lib/utils';

interface MapStore {
  // Filters
  activeCategories: Category[];
  activeCuisines: CuisineType[];
  activePriceLevels: PriceLevel[];
  activeSubCategories: SubCategory[];
  activeEventFilter: 'all' | 'happening-now' | 'this-week' | 'this-month';

  // Selection
  selectedPOI: POI | null;
  hoveredPOI: string | null;

  // Search
  searchQuery: string;
  searchResults: POI[];
  isSearchOpen: boolean;

  // UI
  isSidebarOpen: boolean;
  isDetailPanelOpen: boolean;
  bottomSheetSnap: 'closed' | 'peek' | 'half' | 'full';
  viewMode: 'map' | 'list';

  // Map
  mapCenter: { lat: number; lng: number };
  mapZoom: number;
  selectedZone: Zone | null;
  flyToTarget: { lat: number; lng: number; zoom: number } | null;

  // Computed
  filteredPOIs: POI[];

  // Actions
  toggleCategory: (cat: Category) => void;
  toggleCuisine: (cuisine: CuisineType) => void;
  togglePriceLevel: (level: PriceLevel) => void;
  toggleSubCategory: (sub: SubCategory) => void;
  setEventFilter: (filter: 'all' | 'happening-now' | 'this-week' | 'this-month') => void;
  selectPOI: (poi: POI | null) => void;
  setHoveredPOI: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setIsSearchOpen: (open: boolean) => void;
  clearAllFilters: () => void;
  flyTo: (lat: number, lng: number, zoom?: number) => void;
  clearFlyTo: () => void;
  setMapCenter: (center: { lat: number; lng: number }) => void;
  setMapZoom: (zoom: number) => void;
  setSelectedZone: (zone: Zone | null) => void;
  setBottomSheetSnap: (snap: 'closed' | 'peek' | 'half' | 'full') => void;
  setViewMode: (mode: 'map' | 'list') => void;
  setSidebarOpen: (open: boolean) => void;
}

function computeFiltered(state: {
  activeCategories: Category[];
  activeCuisines: CuisineType[];
  activePriceLevels: PriceLevel[];
  activeSubCategories: SubCategory[];
  activeEventFilter: 'all' | 'happening-now' | 'this-week' | 'this-month';
  selectedZone: Zone | null;
}): POI[] {
  return filterPOIs(
    pois,
    state.activeCategories,
    state.activeCuisines,
    state.activePriceLevels,
    state.activeSubCategories,
    state.activeEventFilter,
    state.selectedZone?.id || null
  );
}

export const useMapStore = create<MapStore>((set) => ({
  activeCategories: [],
  activeCuisines: [],
  activePriceLevels: [],
  activeSubCategories: [],
  activeEventFilter: 'all',
  selectedPOI: null,
  hoveredPOI: null,
  searchQuery: '',
  searchResults: [],
  isSearchOpen: false,
  isSidebarOpen: true,
  isDetailPanelOpen: false,
  bottomSheetSnap: 'closed',
  viewMode: 'map',
  mapCenter: { lat: 24.7342, lng: 46.5725 },
  mapZoom: 16,
  selectedZone: null,
  flyToTarget: null,
  filteredPOIs: pois,

  toggleCategory: (cat) =>
    set((state) => {
      const active = state.activeCategories.includes(cat)
        ? state.activeCategories.filter((c) => c !== cat)
        : [...state.activeCategories, cat];
      const newState = { ...state, activeCategories: active };
      return { activeCategories: active, filteredPOIs: computeFiltered(newState) };
    }),

  toggleCuisine: (cuisine) =>
    set((state) => {
      const active = state.activeCuisines.includes(cuisine)
        ? state.activeCuisines.filter((c) => c !== cuisine)
        : [...state.activeCuisines, cuisine];
      const newState = { ...state, activeCuisines: active };
      return { activeCuisines: active, filteredPOIs: computeFiltered(newState) };
    }),

  togglePriceLevel: (level) =>
    set((state) => {
      const active = state.activePriceLevels.includes(level)
        ? state.activePriceLevels.filter((l) => l !== level)
        : [...state.activePriceLevels, level];
      const newState = { ...state, activePriceLevels: active };
      return { activePriceLevels: active, filteredPOIs: computeFiltered(newState) };
    }),

  toggleSubCategory: (sub) =>
    set((state) => {
      const active = state.activeSubCategories.includes(sub)
        ? state.activeSubCategories.filter((s) => s !== sub)
        : [...state.activeSubCategories, sub];
      const newState = { ...state, activeSubCategories: active };
      return { activeSubCategories: active, filteredPOIs: computeFiltered(newState) };
    }),

  setEventFilter: (filter) =>
    set((state) => {
      const newState = { ...state, activeEventFilter: filter };
      return { activeEventFilter: filter, filteredPOIs: computeFiltered(newState) };
    }),

  selectPOI: (poi) =>
    set({
      selectedPOI: poi,
      isDetailPanelOpen: !!poi,
      bottomSheetSnap: poi ? 'peek' : 'closed',
    }),

  setHoveredPOI: (id) => set({ hoveredPOI: id }),

  setSearchQuery: (query) =>
    set({
      searchQuery: query,
      searchResults: fuzzySearch(pois, query).slice(0, 8),
    }),

  setIsSearchOpen: (open) => set({ isSearchOpen: open, searchQuery: '', searchResults: [] }),

  clearAllFilters: () =>
    set({
      activeCategories: [],
      activeCuisines: [],
      activePriceLevels: [],
      activeSubCategories: [],
      activeEventFilter: 'all',
      selectedZone: null,
      filteredPOIs: pois,
    }),

  flyTo: (lat, lng, zoom = 18) => set({ flyToTarget: { lat, lng, zoom } }),
  clearFlyTo: () => set({ flyToTarget: null }),
  setMapCenter: (center) => set({ mapCenter: center }),
  setMapZoom: (zoom) => set({ mapZoom: zoom }),
  setSelectedZone: (zone) =>
    set((state) => {
      const newState = { ...state, selectedZone: zone };
      return { selectedZone: zone, filteredPOIs: computeFiltered(newState) };
    }),
  setBottomSheetSnap: (snap) => set({ bottomSheetSnap: snap }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
}));
