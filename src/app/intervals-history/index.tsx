import IntervalCard from "@/components/IntervalCard";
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

export default function IntervalsHistory() {
  const { intervalsHistory } = useTimerHistory();
  const router = useRouter();

  console.log("intervalsHistory", intervalsHistory);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        {intervalsHistory.length === 0 ? (
          <EmptyState
            message={
              "No intervals history yet. Start a timer to create some history!"
            }
            buttonText={"Open Intervals"}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/timer",
                params: { screen: "intervals" },
              })
            }
          />
        ) : (
          <FlatList
            contentContainerStyle={styles.list}
            data={intervalsHistory}
            renderItem={({ item }) => <IntervalCard item={item} />}
            keyExtractor={(item) => item.id}
          />
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: Spacing.two,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  list: {
    width: "100%",
    gap: Spacing.three,
  },
  bodyText: {
    color: Colors.textPrimary,
    fontSize: 20,
    textAlign: "center",
    padding: Spacing.three,
  },
});
