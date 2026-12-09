/* ============================================================
   MY PORTFOLIO
   Global Theme Store
============================================================ */

import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ============================================================
   Types
============================================================ */

export type Theme = "dark" | "light";

interface ThemeState {
  theme: Theme;

  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

/* ============================================================
   Store
============================================================ */

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark",

      setTheme: (theme) => {
        set({ theme });
      },

      toggleTheme: () => {
        set((state) => ({
          theme:
            state.theme === "dark"
              ? "light"
              : "dark",
        }));
      },
    }),

    {
      name: "my-portfolio-theme",

      partialize: (state) => ({
        theme: state.theme,
      }),
    }
  )
);