import { Colors, Spacing } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "./PrimaryButton";

type Props = {
  message: string;
  buttonText: string;
  onPress: () => void;
};

export function EmptyState({ message, buttonText, onPress }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
      <PrimaryButton text={buttonText} onPress={onPress} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: Spacing.four,
  },
  text: {
    color: Colors.textPrimary,
    fontSize: 20,
    textAlign: "center",
    padding: Spacing.three,
  },
});
