import ActivitySelector, {
  Activity,
} from "@/components/timer/ActivitySelector";
import { Countdown } from "@/components/timer/Countdown";
import { IntervalTimer } from "@/components/timer/IntervalTimer";
import { Stopwatch } from "@/components/timer/Stopwatch";
import { Colors, FontSize, Spacing } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Timer() {
  const { screen } = useLocalSearchParams<{
    screen?: "stopwatch" | "intervals" | "countdown";
  }>();

  const [selectedScreen, setSelectedScreen] = useState<
    "stopwatch" | "intervals" | "countdown"
  >(screen ?? "stopwatch");

  const [selectedActivity, setSelectedActivity] = useState<Activity>("other");

  const isStopwatch = selectedScreen === "stopwatch";
  const isIntervals = selectedScreen === "intervals";
  const isCountdown = selectedScreen === "countdown";
  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <View style={{ opacity: isCountdown ? 0.2 : 1 }}>
          <ActivitySelector
            selectedActivity={selectedActivity}
            onSelect={setSelectedActivity}
            disabled={isCountdown}
          />
        </View>

        <Pressable
          style={[styles.tab, isStopwatch && styles.activeTab]}
          onPress={() => setSelectedScreen("stopwatch")}
        >
          <Ionicons
            name="stopwatch-outline"
            size={22}
            color={isStopwatch ? Colors.textPrimary : Colors.textSecondary}
          />
          <Text style={[styles.tabText, isStopwatch && styles.activeTabText]}>
            Stopwatch
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tab, isIntervals && styles.activeTab]}
          onPress={() => setSelectedScreen("intervals")}
        >
          <Ionicons
            name="repeat-outline"
            size={22}
            color={isIntervals ? Colors.textPrimary : Colors.textSecondary}
          />
          <Text style={[styles.tabText, isIntervals && styles.activeTabText]}>
            Intervals
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tab, isCountdown && styles.activeTab]}
          onPress={() => setSelectedScreen("countdown")}
        >
          <Ionicons
            name="hourglass-outline"
            size={22}
            color={isCountdown ? Colors.textPrimary : Colors.textSecondary}
          />
          <Text style={[styles.tabText, isCountdown && styles.activeTabText]}>
            Countdown
          </Text>
        </Pressable>
      </View>

      {isStopwatch && <Stopwatch activity={selectedActivity} />}
      {isIntervals && <IntervalTimer activity={selectedActivity} />}
      {isCountdown && <Countdown />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    flexDirection: "row",
    paddingTop: Spacing.six,
    paddingBottom: Spacing.three,
    paddingHorizontal: Spacing.five,
    backgroundColor: Colors.surface,
    gap: Spacing.one,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.two,
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: Colors.accent,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
    fontWeight: "600",
  },
  activeTabText: {
    color: Colors.textPrimary,
  },
});
