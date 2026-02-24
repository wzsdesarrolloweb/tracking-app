import { useEffect } from 'react';
import { useShallow } from 'zustand/shallow';
import { useChallengeStore } from '../store/challengeStore';
import { ChallengeId } from '../constants/types';

/**
 * Convenience hook that exposes challenge state and actions.
 * Automatically resets challenges when the day changes.
 */
export function useChallenges() {
  const { date, challenges, allCompletedAt, updateProgress, resetIfNewDay } =
    useChallengeStore(
      useShallow((s) => ({
        date: s.date,
        challenges: s.challenges,
        allCompletedAt: s.allCompletedAt,
        updateProgress: s.updateProgress,
        resetIfNewDay: s.resetIfNewDay,
      })),
    );

  // Reset on mount (covers app cold-start on a new day)
  useEffect(() => {
    resetIfNewDay();
  }, [resetIfNewDay]);

  const completedCount = challenges.filter((c) => c.completed).length;
  const allCompleted = completedCount === challenges.length;

  const addProgress = (id: ChallengeId, amount?: number) => {
    const challenge = challenges.find((c) => c.id === id);
    updateProgress(id, amount ?? challenge?.step ?? 10);
  };

  return {
    date,
    challenges,
    allCompletedAt,
    completedCount,
    allCompleted,
    addProgress,
  } as const;
}
