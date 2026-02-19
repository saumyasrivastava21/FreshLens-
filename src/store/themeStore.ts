import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      isDark: true,

      toggleTheme: () => {
        const newTheme = get().theme === "dark" ? "light" : "dark";

        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(newTheme);

        set({
          theme: newTheme,
          isDark: newTheme === "dark",
        });
      },

      setTheme: (theme: Theme) => {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(theme);

        set({
          theme,
          isDark: theme === "dark",
        });
      },
    }),
    {
      name: "freshlens-theme",
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          document.documentElement.classList.remove("light", "dark");
          document.documentElement.classList.add(state.theme);
        }
      },
    }
  )
);


