import { ScreenContainer } from "@/components/ui/ScreenContainer";
import { Title } from "@/components/ui/Title";
import { Colors, Spacing } from "@/constants/theme";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

export default function Overview() {
  const router = useRouter();
  return (
    <ScreenContainer>
      <Title>Overview</Title>
      <Pressable
        onPress={() => router.push("/intervals-history")}
        style={styles.card}
      >
        <Text style={styles.cardText}>Intervals history</Text>
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    padding: Spacing.three,
    borderRadius: Spacing.two,
  },
  cardText: {
    color: Colors.textPrimary,
  },
});
