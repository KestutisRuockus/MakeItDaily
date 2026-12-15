import { EmptyState } from "@/components/ui/EmptyState";
import { ScreenContainer } from "@/components/ui/ScreenContainer";
import {
    BottomTabInset,
    Colors,
    MaxContentWidth,
    Spacing,
} from "@/constants/theme";
import { useTimerHistory } from "@/context/TimerHistoryContext";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import StopwatchRecordCard from "./StopwatchRecordCard";

export default function StopwatchHistory() {
  const { stopwatchHistory, setStopwatchHistory } = useTimerHistory();
  const router = useRouter();

  const handleDelete = (id: string) => {
    setStopwatchHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ScreenContainer>
      <View style={styles.content}>
        {stopwatchHistory.length === 0 ? (
          <EmptyState
            message="No intervals history yet. Start a timer to create some history!"
            buttonText="Open Stopwatch"
            onPress={() =>
              router.push({
                pathname: "/(tabs)/timer",
                params: { screen: "stopwatch" },
              })
            }
          />
        ) : (
          <FlatList
            style={styles.container}
            contentContainerStyle={styles.list}
            data={stopwatchHistory}
            renderItem={({ item }) => (
              <StopwatchRecordCard
                item={item}
                onDelete={() => handleDelete(item.id)}
              />
            )}
            keyExtractor={(item) => item.id}
          />
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: Spacing.four,
  },
  list: {
    width: "100%",
    gap: Spacing.three,
  },
  content: {
    flex: 1,
    width: "100%",
    paddingHorizontal: Spacing.two,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  bodyText: {
    color: Colors.textPrimary,
    fontSize: 20,
    textAlign: "center",
    padding: Spacing.three,
  },
});
