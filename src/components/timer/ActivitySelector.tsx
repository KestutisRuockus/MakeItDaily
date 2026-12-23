import { activities } from "@/constants/activities";
import { Colors, Spacing } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type Activity = "walking" | "running" | "cycling" | "swimming" | "other";

type Props = {
  selectedActivity: Activity;
  onSelect: (activity: Activity) => void;
  disabled?: boolean;
};

export default function ActivitySelector({
  selectedActivity,
  onSelect,
  disabled = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const activity = activities.find(
    (activity) => activity.id === selectedActivity,
  );

  const iconBackgroundColor = activity
    ? `${activity.color}30`
    : Colors.background;

  useEffect(() => {
    if (disabled) {
      setIsOpen(false);
    }
  }, [disabled]);

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}
        onPress={() => setIsOpen((prev) => !prev)}
        disabled={disabled}
      >
        <Ionicons
          name={activity?.icon ?? "help-circle-outline"}
          size={32}
          color={activity?.color ?? Colors.textSecondary}
        />

        <Ionicons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={24}
          color={Colors.textSecondary}
        />
      </Pressable>

      {isOpen && (
        <View style={styles.dropdown}>
          {activities.map((activity) => (
            <Pressable
              key={activity.id}
              style={styles.option}
              onPress={() => {
                onSelect(activity.id);
                setIsOpen(false);
              }}
            >
              <Ionicons name={activity.icon} size={22} color={activity.color} />
              <Text style={styles.text}>{activity.name}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 10,
    flex: 1,
  },
  dropdown: {
    position: "absolute",
    top: 46,
    left: 0,
    minWidth: 150,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: Spacing.two,
    elevation: 5,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
    padding: Spacing.two,
  },
  text: {
    color: Colors.textPrimary,
    fontSize: 16,
  },
  iconContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.two,
    borderRadius: 10,
  },
});
