export type Goal = "steps" | "activeTime" | "calories" | "workouts";

export const DAILY_GOALS_KEY = "daily_goals";

export const DEFAULT_DAILY_GOALS: Record<Goal, number> = {
  steps: 6000,
  activeTime: 300,
  calories: 300,
  workouts: 1,
};
