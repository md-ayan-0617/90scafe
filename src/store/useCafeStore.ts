import { create } from 'zustand';

export type MenuCategory =
  | 'ALL'
  | 'COFFEE & AFFOGATO'
  | 'GARLIC BREADS & TOASTS'
  | 'BURGERS & PLATTERS'
  | 'PASTA & WOOD-FIRED'
  | 'CHAI & SHAKES'
  | 'DESSERTS & VEGAN';

interface CafeState {
  nightMode: boolean;
  toggleNightMode: () => void;
  setNightMode: (val: boolean) => void;
  activeVinylId: string | null;
  setActiveVinylId: (id: string | null) => void;
  activeCategory: MenuCategory;
  setActiveCategory: (category: MenuCategory) => void;
  inquiryItems: string[];
  toggleInquiryItem: (itemId: string) => void;
  clearInquiry: () => void;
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
  activeCategory: 'ALL',
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  inquiryItems: [],
  toggleInquiryItem: (itemId) =>
    set((state) => ({
      inquiryItems: state.inquiryItems.includes(itemId)
        ? state.inquiryItems.filter((id) => id !== itemId)
        : [...state.inquiryItems, itemId],
    })),
  clearInquiry: () => set({ inquiryItems: [] }),
  audioEnabled: false,
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
}));
