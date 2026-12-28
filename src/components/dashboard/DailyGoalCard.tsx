import { GoalColors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

type Goal = "steps" | "activeTime" | "calories" | "workouts";

export type DailyGoal = {
  goal: Goal;
  label: string;
  target: number;
  current: number;
  dailyGoalsLoading: boolean;
};

export default function DailyGaolCard({
  goal,
  label,
  target,
  current,
  dailyGoalsLoading,
}: DailyGoal) {
  const color = GoalColors[goal];
  const isCompleted = current >= target;
  return (
    <View
      style={[
        styles.block,
        {
          backgroundColor: isCompleted ? color.background : `${color.accent}30`,
        },
      ]}
    >
      <View style={styles.labelRow}>
        <Text
          style={[
            styles.label,
            { color: isCompleted ? color.accent : color.text },
          ]}
        >
          {label}
        </Text>
        {isCompleted && (
          <Ionicons name="checkmark-circle" size={24} color={color.accent} />
        )}
      </View>
      {dailyGoalsLoading ? (
        <ActivityIndicator />
      ) : (
        <Text
          style={[
            styles.body,
            {
              color: isCompleted ? color.accent : color.text,
            },
          ]}
        >
          {current}/{target}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    width: "48%",
    padding: 16,
    borderRadius: 12,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 20,
  },
  body: {
    fontSize: 18,
  },
});
