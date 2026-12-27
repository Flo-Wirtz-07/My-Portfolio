import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Season } from './chapters';

type SeasonState = { stamps: Season[]; sound: boolean; collect: (season: Season) => void; reset: () => void; toggleSound: () => void };

/** Stamps are remembered on this device. Sound always starts off. */
export const useSeasonStore = create<SeasonState>()(persist(set => ({
  stamps: [],
  sound: false,
  collect: season => set(s => s.stamps.includes(season) ? s : { stamps: [...s.stamps, season] }),
  reset: () => set({ stamps: [] }),
  toggleSound: () => set(s => ({ sound: !s.sound })),
}), { name: 'my-portfolio-stamps', partialize: s => ({ stamps: s.stamps }) }));
