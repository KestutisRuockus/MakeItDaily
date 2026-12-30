import {
  DEFAULT_DAILY_GOALS,
  Goal,
  RESET_DAILY_PROGRESS,
} from "@/constants/dailyGoals";
import { Colors, Spacing } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ScreenContainer } from "../ui/ScreenContainer";
import DailyGoalCard, { DailyGoal } from "./DailyGoalCard";
import DailyGoalsForm from "./DailyGoalsForm";

type Props = {
  dailyGoals: typeof DEFAULT_DAILY_GOALS;
  dailyGoalsLoading: boolean;
  onSave: (newGoals: typeof DEFAULT_DAILY_GOALS) => void;
  currentProgress: typeof RESET_DAILY_PROGRESS;
};

const goalLabels: Record<Goal, string> = {
  steps: "Steps",
  activeTime: "Active time",
  calories: "Calories",
  workouts: "Workouts",
};

export default function DailyGoals({
  dailyGoals,
  dailyGoalsLoading,
  onSave,
  currentProgress,
}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const dailyGoalsSummary: DailyGoal[] = (
    Object.keys(dailyGoals) as Goal[]
  ).map((goal) => ({
    goal,
    label: goalLabels[goal],
    target: dailyGoals[goal],
    current: currentProgress[goal],
    dailyGoalsLoading,
  }));

  const isAllGoalsCompleted = dailyGoalsSummary.every(
    (goal) => Number(goal.current) >= goal.target,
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
        <View style={styles.header}>
          <Text style={styles.title}>Daily Goals</Text>
          <Pressable onPress={toggleModal} style={styles.editButton}>
            <Ionicons name="pencil-outline" size={24} color={Colors.success} />
          </Pressable>
        </View>
        {dailyGoalsSummary.map((goal) => (
          <DailyGoalCard key={goal.goal} {...goal} />
        ))}
      </View>
      <Modal
        visible={isModalOpen}
        animationType="slide"
        transparent
        onRequestClose={toggleModal}
      >
        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
          <View style={styles.modalBackground}>
            <DailyGoalsForm
              dailyGoals={dailyGoals}
              onClose={toggleModal}
              onSave={onSave}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.two,
  },
  title: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
  editButton: {
    backgroundColor: Colors.background,
    padding: Spacing.one,
    borderRadius: 6,
  },
  modalBackground: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
});
