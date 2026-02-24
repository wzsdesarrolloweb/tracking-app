import { Challenge } from './types';

export const CHALLENGES_TEMPLATE: Omit<Challenge, 'progress' | 'completed'>[] = [
  {
    id: 'pushups',
    label: 'Flexiones',
    voiceKeywords: ['flexiones', 'flexión', 'flexion'],
    goal: 50,
    unit: 'reps',
    step: 10,
  },
  {
    id: 'squats',
    label: 'Sentadillas',
    voiceKeywords: ['sentadillas', 'sentadilla'],
    goal: 50,
    unit: 'reps',
    step: 10,
  },
  {
    id: 'abs',
    label: 'Abdominales',
    voiceKeywords: ['abdominales', 'abdominal'],
    goal: 50,
    unit: 'reps',
    step: 10,
  },
  {
    id: 'walk',
    label: 'Caminar',
    voiceKeywords: ['caminar', 'caminata', 'camino'],
    goal: 50,
    unit: 'min',
    step: 10,
  },
];

export const buildDailyChallenges = (): Challenge[] =>
  CHALLENGES_TEMPLATE.map((c) => ({
    ...c,
    progress: 0,
    completed: false,
  }));
