import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useChallengeStore } from '../store/challengeStore';
import { ChallengeId } from '../constants/types';

/**
 * Custom hook to consume the challenge store from components.
 *
 * Automatically ensures the state matches today's date on mount.
 */
export const useChallenges = () => {
  const {
    date,
    challenges,
    allCompletedAt,
    updateProgress,
    resetDay,
    ensureToday,
  } = useChallengeStore(
    useShallow((s) => ({
      date: s.date,
      challenges: s.challenges,
      allCompletedAt: s.allCompletedAt,
      updateProgress: s.updateProgress,
      resetDay: s.resetDay,
      ensureToday: s.ensureToday,
    })),
  );

  useEffect(() => {
    ensureToday();
  }, [ensureToday]);

  const completedCount = challenges.filter((c) => c.completed).length;
  const allCompleted = completedCount === challenges.length;

  const getChallenge = (id: ChallengeId) =>
    challenges.find((c) => c.id === id) ?? null;

  return {
    date,
    challenges,
    allCompletedAt,
    completedCount,
    allCompleted,
    getChallenge,
    updateProgress,
    resetDay,
  };
};
