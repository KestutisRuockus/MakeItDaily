import { Colors, FontSize } from "@/constants/theme";
import { formatTime } from "@/utils/formatTime";
import { StyleSheet, Text } from "react-native";

type Props = {
  label?: string;
  time: number;
  large?: boolean;
};

export function FormattedTime({ label, time, large = false }: Props) {
  return (
    <Text style={[styles.timer, large && styles.largeTimer]}>
      {label && <Text style={styles.smallNumber}>{label} </Text>}
      {formatTime(time)}
    </Text>
  );
}

const styles = StyleSheet.create({
  timer: {
    textTransform: "uppercase",
    color: Colors.textPrimary,
    fontSize: FontSize.subTitle,
  },
  largeTimer: {
    fontSize: 48,
  },
  smallNumber: {
    fontSize: 16,
  },
});
