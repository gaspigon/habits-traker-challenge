import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Habit, Progress } from "../types/habit";

interface HabitState {
  habits: Habit[];
  progress: Progress;
  loading: boolean;
  toggleHabit: (habitId: string, date: string) => void;
  addHabit: (title: string) => void;
  fetchHabits: () => Promise<void>;
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: [],
      progress: {},
      loading: false,
      toggleHabit: (habitId, date) => {
        const { progress } = get();
        const completed = progress[date] || [];
        const updated = completed.includes(habitId)
          ? completed.filter((id) => id !== habitId)
          : [...completed, habitId];

        set({
          progress: {
            ...progress,
            [date]: updated,
          },
        });
      },

      addHabit: (title) =>
        set((state) => ({
          habits: [...state.habits, { id: Date.now().toString(), title }],
        })),

      fetchHabits: async () => {
        try {
        set({ loading: true });
          const res = await axios.get(
            "https://68c1b58598c818a69402d394.mockapi.io/api/habits"
          );
          set({ habits: res.data, loading: false });
        } catch (error) {
          console.error("Error al cargar hábitos:", error);
            set({ loading: false });
        }
      },
    }),
    {
      name: "habit-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
