export type ChallengeId = 'pushups' | 'squats' | 'abs' | 'walk';

export interface Challenge {
  id: ChallengeId;
  label: string;
  voiceKeywords: string[];
  goal: number;
  unit: string;
  step: number;
  progress: number;
  completed: boolean;
}

export interface DailyChallenges {
  date: string; // yyyy-mm-dd
  challenges: Challenge[];
  allCompletedAt: number | null; // timestamp
}
