import DailyGoals from "@/components/dashboard/DailyGoals";
import { ScreenContainer } from "@/components/ui/ScreenContainer";
import { DAILY_GOALS_KEY, DEFAULT_DAILY_GOALS } from "@/constants/dailyGoals";
import {
  BottomTabInset,
  Colors,
  FontSize,
  MaxContentWidth,
  Spacing,
} from "@/constants/theme";
import { getStorageData } from "@/utils/storage";
import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [dailyGoals, setDailyGoals] = useState(DEFAULT_DAILY_GOALS);
  const [dailyGoalsLoading, setDailyGoalsLoading] = useState(true);

  useEffect(() => {
    async function loadGoals() {
      const savedGoals =
        await getStorageData<typeof DEFAULT_DAILY_GOALS>(DAILY_GOALS_KEY);

      setDailyGoals(savedGoals ?? DEFAULT_DAILY_GOALS);
      setDailyGoalsLoading(false);
    }

    loadGoals();
  }, []);

  return (
    <ScreenContainer>
      <SafeAreaView style={styles.safeArea}>
        <DailyGoals
          dailyGoals={dailyGoals}
          dailyGoalsLoading={dailyGoalsLoading}
          onSave={setDailyGoals}
        />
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
