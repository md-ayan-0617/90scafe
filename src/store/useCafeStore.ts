import { create } from 'zustand';

export type MenuCategory =
  | 'ALL TRACKS'
  | 'COFFEE & AFFOGATO'
  | 'GARLIC BREADS'
  | 'FAST FOOD'
  | 'DESSERTS'
  | 'VEGAN';

interface CafeState {
  nightMode: boolean;
  toggleNightMode: () => void;
  setNightMode: (val: boolean) => void;
  activeVinylId: string | null;
  setActiveVinylId: (id: string | null) => void;
  activeCategory: MenuCategory;
  setActiveCategory: (category: MenuCategory) => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
}

export const useCafeStore = create<CafeState>((set) => ({
  nightMode: false,
  toggleNightMode: () =>
    set((state) => {
      const next = !state.nightMode;
      document.documentElement.setAttribute('data-theme', next ? 'night' : 'day');
      return { nightMode: next };
    }),
  setNightMode: (val) =>
    set(() => {
      document.documentElement.setAttribute('data-theme', val ? 'night' : 'day');
      return { nightMode: val };
    }),
  activeVinylId: 'tile-2',
  setActiveVinylId: (id) => set({ activeVinylId: id }),
  activeCategory: 'ALL TRACKS',
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  audioEnabled: false,
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
}));
