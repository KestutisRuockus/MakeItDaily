import { Stopwatch } from "@/components/timer/Stopwatch";
import { useTimerHistory } from "@/context/TimerHistoryContext";

export default function Timer() {
  const { intervalsHistory, setIntervalsHistory } = useTimerHistory();

  // TODO: remove props drilling from IntervalTimer and use context instead

  return (
    // <IntervalTimer
    //   intervalsHistory={intervalsHistory}
    //   setIntervalsHistory={setIntervalsHistory}
    // />
    <Stopwatch />
  );
}
