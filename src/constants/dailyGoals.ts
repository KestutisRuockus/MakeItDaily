export type Goal = "steps" | "activeTime" | "calories" | "workouts";

export const DAILY_GOALS_KEY = "daily_goals";
export const CURRENT_DAY_PROGRESS_KEY = "current_day_progress";

type CurrentDayProgres = {
  date: string;
  steps: number;
  activeTime: number;
  calories: number;
  workouts: number;
};

export const DEFAULT_DAILY_GOALS: Record<Goal, number> = {
  steps: 6000,
  activeTime: 300,
  calories: 300,
  workouts: 1,
};

const today = new Date().toLocaleDateString("lt-LT");

export const RESET_DAILY_PROGRESS: CurrentDayProgres = {
  date: today,
  steps: 6000,
  activeTime: 0,
  calories: 0,
  workouts: 0,
};
