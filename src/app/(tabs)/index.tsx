import DailyGoals from "@/components/dashboard/DailyGoals";
import { ScreenContainer } from "@/components/ui/ScreenContainer";
import {
  CURRENT_DAY_PROGRESS_KEY,
  DAILY_GOALS_KEY,
  DEFAULT_DAILY_GOALS,
  RESET_DAILY_PROGRESS,
} from "@/constants/dailyGoals";
import {
  BottomTabInset,
  Colors,
  FontSize,
  MaxContentWidth,
  Spacing,
} from "@/constants/theme";
import { getStorageData, setStorageData } from "@/utils/storage";
import { Pedometer } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [dailyGoals, setDailyGoals] = useState(DEFAULT_DAILY_GOALS);
  const [currentProgress, setCurrentProgress] = useState(RESET_DAILY_PROGRESS);
  const [storageDataLoading, setStorageDataLoading] = useState(true);
  const lastSavedProgress = useRef(RESET_DAILY_PROGRESS);
  const initialSensorSteps = useRef<number | null>(null);
  const stepsBeforeSensor = useRef(0);

  useEffect(() => {
    async function loadDataFromStorage() {
      const savedGoals =
        await getStorageData<typeof DEFAULT_DAILY_GOALS>(DAILY_GOALS_KEY);

      const savedProgress = await getStorageData<typeof RESET_DAILY_PROGRESS>(
        CURRENT_DAY_PROGRESS_KEY,
      );

      setDailyGoals(savedGoals ?? DEFAULT_DAILY_GOALS);
      const progress = savedProgress ?? RESET_DAILY_PROGRESS;
      stepsBeforeSensor.current = progress.steps;

      lastSavedProgress.current = progress;
      setCurrentProgress(progress);
      setStorageDataLoading(false);
    }

    loadDataFromStorage();
  }, []);

  useEffect(() => {
    if (!storageDataLoading) {
      const isProgressMadeEnough =
        currentProgress.steps - lastSavedProgress.current.steps >= 25 ||
        currentProgress.activeTime - lastSavedProgress.current.activeTime >=
          1 ||
        currentProgress.calories - lastSavedProgress.current.calories >= 3;

      if (isProgressMadeEnough) {
        setStorageData(CURRENT_DAY_PROGRESS_KEY, currentProgress);
        lastSavedProgress.current = currentProgress;
      }
    }
  }, [currentProgress, storageDataLoading]);

  useEffect(() => {
    if (storageDataLoading) return;

    let subscription: ReturnType<typeof Pedometer.watchStepCount> | null = null;

    function startPedometer() {
      subscription = Pedometer.watchStepCount((result) => {
        if (initialSensorSteps.current === null) {
          initialSensorSteps.current = result.steps;
          return;
        }

        const stepsSinceStart = result.steps - initialSensorSteps.current;

        setCurrentProgress((prev) => ({
          ...prev,
          steps: stepsBeforeSensor.current + stepsSinceStart,
        }));

        console.log("Calculated:", stepsBeforeSensor.current + stepsSinceStart);
      });
    }

    startPedometer();

    return () => subscription?.remove();
  }, [storageDataLoading]);

  const testCurrentProgressChange = () => {
    setCurrentProgress((prev) => {
      return {
        ...prev,
        steps: prev.steps + 10,
        activeTime: prev.activeTime + 0.5,
        calories: prev.calories + 1,
      };
    });
  };

  return (
    <ScreenContainer>
      <SafeAreaView style={styles.safeArea}>
        <DailyGoals
          dailyGoals={dailyGoals}
          dailyGoalsLoading={storageDataLoading}
          onSave={setDailyGoals}
          currentProgress={currentProgress}
        />
        <Pressable
          onPress={testCurrentProgressChange}
          style={{ padding: 8, backgroundColor: "white" }}
        >
          <Text>display current progress in daily goal cards</Text>
        </Pressable>
      </SafeAreaView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.two,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: Spacing.two,
    gap: Spacing.two,
  },
  title: {
    textAlign: "center",
    color: Colors.accent,
    fontSize: FontSize.title,
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
});
