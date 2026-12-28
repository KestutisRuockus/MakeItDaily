import { DEFAULT_DAILY_GOALS, Goal } from "@/constants/dailyGoals";
import { Colors, Spacing } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { ScreenContainer } from "../ui/ScreenContainer";
import DailyGoalCard, { DailyGoal } from "./DailyGoalCard";

type Props = {
  dailyGoals: typeof DEFAULT_DAILY_GOALS;
  dailyGoalsLoading: boolean;
};

const goalLabels: Record<Goal, string> = {
  steps: "Steps",
  activeTime: "Active time",
  calories: "Calories",
  workouts: "Workouts",
};

export default function DailyGoals({ dailyGoals, dailyGoalsLoading }: Props) {
  const dailyGoalsSummary: DailyGoal[] = (
    Object.keys(dailyGoals) as Goal[]
  ).map((goal) => ({
    goal,
    label: goalLabels[goal],
    target: dailyGoals[goal],
    current: 0,
    dailyGoalsLoading,
  }));

  const isAllGoalsCompleted = dailyGoalsSummary.every(
    (goal) => goal.current >= goal.target,
  );

  return (
    <ScreenContainer>
      <View
        style={[
          styles.container,
          {
            backgroundColor: isAllGoalsCompleted
              ? `${Colors.accent}99`
              : `${Colors.accent}20`,
          },
        ]}
      >
        {dailyGoalsSummary.map((goal) => (
          <DailyGoalCard key={goal.goal} {...goal} />
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    padding: Spacing.two,
    borderRadius: 16,
  },
});
