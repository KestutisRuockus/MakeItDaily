import OverviewCard from "@/components/overview/OverviewCard";
import { ScreenContainer } from "@/components/ui/ScreenContainer";
import { Title } from "@/components/ui/Title";
import { Spacing } from "@/constants/theme";
import { ScrollView, StyleSheet } from "react-native";

export default function Overview() {
  return (
    <ScreenContainer>
      <Title>Overview</Title>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
      >
        <OverviewCard
          title="Intervals history"
          icon="repeat"
          description="View your previous intervals"
          pathname="/intervals-history"
        />
        <OverviewCard
          title="Stopwatch history"
          icon="hourglass"
          description="View your previous stopwatch sessions"
          pathname="/stopwatch-history"
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    width: "100%",
  },
  container: {
    padding: Spacing.six,
    gap: Spacing.three,
  },
});
