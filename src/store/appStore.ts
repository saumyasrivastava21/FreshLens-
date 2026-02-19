import { create } from 'zustand';
import { FoodItem, SummaryStats } from '@/types';

interface AppState {
  foodItems: FoodItem[];
  stats: SummaryStats;
  setFoodItems: (items: FoodItem[]) => void;
  addFoodItem: (item: FoodItem) => void;
  updateStats: (stats: SummaryStats) => void;
}

export const useAppStore = create<AppState>((set) => ({
  foodItems: [],
  stats: {
    totalItems: 0,
    expiringSoon: 0,
    spoiledItems: 0,
    estimatedSavings: 0,
  },
  setFoodItems: (items) => set({ foodItems: items }),
  addFoodItem: (item) => set((state) => ({ 
    foodItems: [...state.foodItems, item] 
  })),
  updateStats: (stats) => set({ stats }),
}));

