import { getActivity } from "@/constants/activities";
import { Colors, Spacing } from "@/constants/theme";
import { IntervalHistoryItem } from "@/context/TimerHistoryContext";
import { formatDate } from "@/utils/formatDate";
import { formatTime } from "@/utils/formatTime";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type IntervalCardProps = {
  item: IntervalHistoryItem;
};

export default function IntervalCard({ item }: IntervalCardProps) {
  const router = useRouter();
  const activity = getActivity(item.activity);
  const activityBackgroundColor = activity
    ? `${activity.color}30`
    : Colors.background;

  return (
    <Pressable
      style={[styles.container, { backgroundColor: activityBackgroundColor }]}
      onPress={() =>
        router.push({
          pathname: "/intervals-history/[id]",
          params: { id: item.id },
        })
      }
    >
      <View style={styles.heading}>
        <View style={styles.activityInfo}>
          <Ionicons
            name={activity?.icon ?? "help-circle-outline"}
            size={22}
            color={activity?.color ?? Colors.textSecondary}
          />
          <Text style={styles.headingText}>
            {formatDate(new Date(item.date))}
          </Text>
        </View>
        <Text style={styles.headingText}>
          {item.intervals.length} intervals
        </Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.body}>
        <Text style={styles.bodyText}>Overall time:</Text>
        <Text style={styles.bodyText}>{formatTime(item.overallTime)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    width: "100%",
    padding: Spacing.four,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  activityInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  headingText: {
    color: Colors.textPrimary,
    fontSize: 16,
  },
  body: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: Spacing.four,
  },
  bodyText: {
    color: Colors.textPrimary,
    fontSize: 20,
  },
  divider: {
    borderColor: Colors.border,
    borderWidth: 1,
    marginVertical: Spacing.two,
  },
});
