import { getActivity } from "@/constants/activities";
import { Colors, Spacing } from "@/constants/theme";
import { StopwatchHistoryItem } from "@/context/TimerHistoryContext";
import { formatDate } from "@/utils/formatDate";
import { formatTime } from "@/utils/formatTime";
import { Ionicons } from "@expo/vector-icons";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  item: StopwatchHistoryItem;
  onDelete: () => void;
};

export default function StopwatchRecordCard({ item, onDelete }: Props) {
  const activity = getActivity(item.activity);
  const activityBackgroundColor = activity
    ? `${activity.color}30`
    : Colors.background;

  const confirmDelete = () => {
    Alert.alert(
      "Delete record",
      "Are you sure you want to delete this record?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: onDelete,
        },
      ],
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: activityBackgroundColor }]}
    >
      <View style={styles.topLine}>
        <Ionicons
          name={activity?.icon ?? "help-circle-outline"}
          size={22}
          color={activity?.color ?? Colors.textSecondary}
        />
        <Text style={styles.text}>{formatDate(new Date(item.date))}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.body}>
        <Text style={styles.text}>{formatTime(item.duration)}</Text>
        <Pressable onPress={confirmDelete}>
          <Ionicons name="trash" size={20} color={Colors.error} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    // backgroundColor: Colors.background,
    width: "100%",
    padding: Spacing.four,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  text: {
    color: Colors.textPrimary,
    fontSize: 16,
  },
  topLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  divider: {
    borderColor: Colors.border,
    borderWidth: 1,
    marginVertical: Spacing.two,
  },
  body: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
