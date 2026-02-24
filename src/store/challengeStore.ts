import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Challenge, ChallengeId, DailyChallenges } from '../constants/types';
import { buildDailyChallenges } from '../constants/challenges';

const STORAGE_KEY = 'daily-challenges';

const todayStr = (): string => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

interface ChallengeState extends DailyChallenges {
  /** Increment progress for a challenge by the given amount. */
  updateProgress: (id: ChallengeId, amount: number) => void;
  /** Reset all challenges if the stored date differs from today. */
  resetIfNewDay: () => void;
}

export const useChallengeStore = create<ChallengeState>()(
  persist(
    (set, get) => ({
      date: todayStr(),
      challenges: buildDailyChallenges(),
      allCompletedAt: null,

      updateProgress: (id, amount) => {
        const { challenges } = get();

        const updated = challenges.map((c): Challenge => {
          if (c.id !== id || c.completed) return c;

          const newProgress = Math.min(c.progress + amount, c.goal);
          const completed = newProgress >= c.goal;

          return { ...c, progress: newProgress, completed };
        });

        const allDone = updated.every((c) => c.completed);

        set({
          challenges: updated,
          allCompletedAt: allDone ? (get().allCompletedAt ?? Date.now()) : get().allCompletedAt,
        });
      },

      resetIfNewDay: () => {
        const today = todayStr();
        if (get().date !== today) {
          set({
            date: today,
            challenges: buildDailyChallenges(),
            allCompletedAt: null,
          });
        }
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        date: state.date,
        challenges: state.challenges,
        allCompletedAt: state.allCompletedAt,
      }),
    },
  ),
);
