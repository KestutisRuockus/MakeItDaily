import { Colors, Spacing } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { ScreenContainer } from "../ui/ScreenContainer";
import DailyGoalCard, { DailyGoal } from "./DailyGoalCard";

const dailyGoalsSummary: DailyGoal[] = [
  { goal: "steps", label: "Steps", target: 8000, current: 4000 },
  { goal: "activeTime", label: "Active time", target: 30, current: 10 },
  { goal: "calories", label: "Calories", target: 300, current: 70 },
  { goal: "workouts", label: "Workouts", target: 1, current: 0 },
];

const isAllGoalsCompleted = dailyGoalsSummary.every(
  (goal) => goal.current >= goal.target,
);

export default function DailyGoals() {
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
