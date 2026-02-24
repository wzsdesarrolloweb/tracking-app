import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Challenge, ChallengeId, DailyChallenges } from '../constants/types';
import { buildDailyChallenges } from '../constants/challenges';

const todayString = (): string => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

interface ChallengeStoreState extends DailyChallenges {
  /** Increment progress for a challenge by `amount` (defaults to the challenge step). */
  updateProgress: (id: ChallengeId, amount?: number) => void;
  /** Reset all challenges for today. */
  resetDay: () => void;
  /** Ensure state matches today's date; resets if stale. */
  ensureToday: () => void;
}

export const useChallengeStore = create<ChallengeStoreState>()(
  persist(
    (set, get) => ({
      date: todayString(),
      challenges: buildDailyChallenges(),
      allCompletedAt: null,

      updateProgress: (id: ChallengeId, amount?: number) => {
        const state = get();
        const challenges = state.challenges.map((c: Challenge) => {
          if (c.id !== id) return c;
          const step = amount ?? c.step;
          const newProgress = Math.min(c.progress + step, c.goal);
          const completed = newProgress >= c.goal;
          return { ...c, progress: newProgress, completed };
        });

        const allDone = challenges.every((c: Challenge) => c.completed);
        const allCompletedAt = allDone && !state.allCompletedAt ? Date.now() : state.allCompletedAt;

        set({ challenges, allCompletedAt });
      },

      resetDay: () => {
        set({
          date: todayString(),
          challenges: buildDailyChallenges(),
          allCompletedAt: null,
        });
      },

      ensureToday: () => {
        const state = get();
        if (state.date !== todayString()) {
          state.resetDay();
        }
      },
    }),
    {
      name: 'challenge-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
