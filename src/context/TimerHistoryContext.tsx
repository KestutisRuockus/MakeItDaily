import { Activity } from "@/components/timer/ActivitySelector";
import { getStorageData, setStorageData } from "@/utils/storage";
import React, { createContext, useEffect } from "react";

export type IntervalHistoryItem = {
  id: string;
  intervals: number[];
  overallTime: number;
  date: string;
  activity: Activity;
};

export type StopwatchHistoryItem = {
  id: string;
  duration: number;
  date: string;
  activity: Activity;
};

type TimerHistoryContextProps = {
  intervalsHistory: IntervalHistoryItem[];
  setIntervalsHistory: React.Dispatch<
    React.SetStateAction<IntervalHistoryItem[]>
  >;
  stopwatchHistory: StopwatchHistoryItem[];
  setStopwatchHistory: React.Dispatch<
    React.SetStateAction<StopwatchHistoryItem[]>
  >;
};

export const TimerHistoryContext =
  createContext<TimerHistoryContextProps | null>(null);

const INTERVALS_HISTORY_KEY = "intervals_history";
const STOPWATCH_HISTORY_KEY = "stopwatch_history";

export const IntervalsHistoryProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [intervalsHistory, setIntervalsHistory] = React.useState<
    IntervalHistoryItem[]
  >([]);
  const [stopwatchHistory, setStopwatchHistory] = React.useState<
    StopwatchHistoryItem[]
  >([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  useEffect(() => {
    const loadHistory = async () => {
      const intervals = await getStorageData<IntervalHistoryItem[]>(
        INTERVALS_HISTORY_KEY,
      );
      const stopwatch = await getStorageData<StopwatchHistoryItem[]>(
        STOPWATCH_HISTORY_KEY,
      );

      setIntervalsHistory(intervals ?? []);
      setStopwatchHistory(stopwatch ?? []);
      setIsLoaded(true);
    };
    loadHistory();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    setStorageData(INTERVALS_HISTORY_KEY, intervalsHistory);
  }, [intervalsHistory, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    setStorageData(STOPWATCH_HISTORY_KEY, stopwatchHistory);
  }, [stopwatchHistory, isLoaded]);

  return (
    <TimerHistoryContext.Provider
      value={{
        intervalsHistory,
        setIntervalsHistory,
        stopwatchHistory,
        setStopwatchHistory,
      }}
    >
      {children}
    </TimerHistoryContext.Provider>
  );
};

export const useTimerHistory = () => {
  const context = React.useContext(TimerHistoryContext);
  if (!context) {
    throw new Error(
      "useTimerHistory must be used within an useTimerHistoryProvider",
    );
  }

  return context;
};
