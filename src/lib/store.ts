import { create } from 'zustand';
import { startOfWeek } from 'date-fns';
interface RotaState {
  currentDate: Date;
  viewMode: 'dashboard' | 'admin';
  setCurrentDate: (date: Date) => void;
  setViewMode: (mode: 'dashboard' | 'admin') => void;
  nextWeek: () => void;
  prevWeek: () => void;
  resetToToday: () => void;
}
export const useRotaStore = create<RotaState>((set) => ({
  currentDate: startOfWeek(new Date(), { weekStartsOn: 1 }),
  viewMode: 'dashboard',
  setCurrentDate: (date) => set({ currentDate: date }),
  setViewMode: (mode) => set({ viewMode: mode }),
  nextWeek: () => set((state) => {
    const next = new Date(state.currentDate);
    next.setDate(next.getDate() + 7);
    return { currentDate: next };
  }),
  prevWeek: () => set((state) => {
    const prev = new Date(state.currentDate);
    prev.setDate(prev.getDate() - 7);
    return { currentDate: prev };
  }),
  resetToToday: () => set({ currentDate: startOfWeek(new Date(), { weekStartsOn: 1 }) }),
}));