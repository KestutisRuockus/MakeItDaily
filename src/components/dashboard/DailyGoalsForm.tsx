import { DAILY_GOALS_KEY, DEFAULT_DAILY_GOALS } from "@/constants/dailyGoals";
import { Colors, Spacing } from "@/constants/theme";
import { setStorageData } from "@/utils/storage";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { Title } from "../ui/Title";

type Props = {
  dailyGoals: typeof DEFAULT_DAILY_GOALS;
  onClose: () => void;
  onSave: (newGoals: typeof DEFAULT_DAILY_GOALS) => void;
};

export default function DailyGoalsForm({ dailyGoals, onClose, onSave }: Props) {
  const [stepsGoal, setStepsGoal] = useState(String(dailyGoals.steps ?? 0));
  const [activeTimeGoal, setActiveTimeGoal] = useState(
    String(dailyGoals.activeTime ?? 0),
  );
  const [caloriesGoal, setCaloriesGoal] = useState(
    String(dailyGoals.calories ?? 0),
  );
  const [workoutsGoal, setWorkoutsGoal] = useState(
    String(dailyGoals.workouts ?? 0),
  );

  const [errors, setErrors] = useState({
    steps: false,
    activeTime: false,
    calories: false,
  });

  const saveDailyGoalsValues = async () => {
    setErrors({ steps: false, activeTime: false, calories: false });

    const newDailyGoalsValues: typeof DEFAULT_DAILY_GOALS = {
      steps: Number(stepsGoal),
      activeTime: Number(activeTimeGoal),
      calories: Number(caloriesGoal),
      workouts: Number(workoutsGoal),
    };

    const newErrors = {
      steps: newDailyGoalsValues.steps === 0,
      activeTime: newDailyGoalsValues.activeTime === 0,
      calories: newDailyGoalsValues.calories === 0,
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      return;
    }

    if (JSON.stringify(dailyGoals) === JSON.stringify(newDailyGoalsValues)) {
      onClose();
      Toast.show({
        type: "info",
        text1: "No changes saved",
        text2: "Your daily goals are already up to date.",
      });
      return;
    }

    try {
      await setStorageData(DAILY_GOALS_KEY, newDailyGoalsValues);

      onSave(newDailyGoalsValues);
      onClose();

      Toast.show({
        type: "success",
        text1: "Daily goals saved!",
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong",
        text2: "Could not save daily goals.",
      });
    }
  };

  const handleNumericInput = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    if (/^[0-9]*$/.test(value)) {
      setter(value);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Title>MANAGE YOUR DAILY GOALS!</Title>
      <View
        style={[
          styles.inputContainer,
          errors.steps && styles.inputErrorBorders,
        ]}
      >
        <Text style={styles.label}>
          {stepsGoal === String(dailyGoals.steps) || stepsGoal === ""
            ? "Steps"
            : `Previous steps goal: ${dailyGoals.steps}`}
        </Text>

        <TextInput
          value={stepsGoal}
          onChangeText={(value) => handleNumericInput(value, setStepsGoal)}
          onBlur={() => {
            if (stepsGoal === "") {
              setStepsGoal("0");
            }
          }}
          keyboardType="numeric"
          maxLength={6}
          style={styles.input}
        />
      </View>
      {errors.steps && (
        <Text style={styles.inputErrorMessage}>
          Steps goal must be greater than 0
        </Text>
      )}
      <View
        style={[
          styles.inputContainer,
          errors.activeTime && styles.inputErrorBorders,
        ]}
      >
        <Text style={styles.label}>
          {activeTimeGoal === String(dailyGoals.activeTime) ||
          activeTimeGoal === ""
            ? "Active Time"
            : `Previous active time goal: ${dailyGoals.activeTime}`}
        </Text>

        <TextInput
          value={activeTimeGoal}
          onChangeText={(value) => handleNumericInput(value, setActiveTimeGoal)}
          onBlur={() => {
            if (activeTimeGoal === "") {
              setActiveTimeGoal("0");
            }
          }}
          keyboardType="numeric"
          maxLength={6}
          style={styles.input}
        />
      </View>
      {errors.activeTime && (
        <Text style={styles.inputErrorMessage}>
          Active time goal must be greater than 0
        </Text>
      )}
      <View
        style={[
          styles.inputContainer,
          errors.calories && styles.inputErrorBorders,
        ]}
      >
        <Text style={styles.label}>
          {caloriesGoal === String(dailyGoals.calories) || caloriesGoal === ""
            ? "Calories"
            : `Previous calories goal: ${dailyGoals.calories}`}
        </Text>

        <TextInput
          value={caloriesGoal}
          onChangeText={(value) => handleNumericInput(value, setCaloriesGoal)}
          onBlur={() => {
            if (caloriesGoal === "") {
              setCaloriesGoal("0");
            }
          }}
          keyboardType="numeric"
          maxLength={6}
          style={styles.input}
        />
      </View>
      {errors.calories && (
        <Text style={styles.inputErrorMessage}>
          Calories goal must be greater than 0
        </Text>
      )}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>
          {workoutsGoal === String(dailyGoals.workouts) || workoutsGoal === ""
            ? "Workouts"
            : `Previous workouts goal: ${dailyGoals.workouts}`}
        </Text>

        <TextInput
          value={workoutsGoal}
          onChangeText={(value) => handleNumericInput(value, setWorkoutsGoal)}
          onBlur={() => {
            if (workoutsGoal === "") {
              setWorkoutsGoal("0");
            }
          }}
          keyboardType="numeric"
          maxLength={6}
          style={styles.input}
        />
      </View>
      <View style={styles.buttonsContainer}>
        <Pressable onPress={onClose} style={styles.button}>
          <Text style={[styles.buttonText, { backgroundColor: Colors.error }]}>
            Cancel
          </Text>
        </Pressable>
        <Pressable onPress={saveDailyGoalsValues} style={styles.button}>
          <Text
            style={[styles.buttonText, { backgroundColor: Colors.success }]}
          >
            Save
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "80%",
    backgroundColor: Colors.surface,
    borderRadius: 6,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
    borderColor: Colors.accent,
    borderWidth: 0.5,
  },
  inputContainer: {
    position: "relative",
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: 6,
    marginTop: 16,
  },

  input: {
    color: Colors.textPrimary,
    padding: 14,
    fontSize: 16,
  },
  inputErrorMessage: {
    fontSize: 12,
    color: Colors.error,
    marginTop: 4,
  },
  inputErrorBorders: {
    borderColor: Colors.error,
  },
  label: {
    position: "absolute",
    left: 12,
    top: -9,
    fontSize: 12,
    backgroundColor: Colors.surface,
    paddingHorizontal: 4,
    color: Colors.accent,
    zIndex: 1,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.three,
    margin: Spacing.four,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    width: 100,
    color: Colors.textPrimary,
    padding: Spacing.two,
    borderRadius: 8,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: Spacing.six,
  },
});
