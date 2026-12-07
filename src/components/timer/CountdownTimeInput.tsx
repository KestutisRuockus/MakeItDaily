import { Colors, Spacing } from "@/constants/theme";
import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  hours: string;
  minutes: string;
  seconds: string;
  onHoursChange: (value: string) => void;
  onMinutesChange: (value: string) => void;
  onSecondsChange: (value: string) => void;
  editable: boolean;
};

export function CountdownTimeInput({
  hours,
  minutes,
  seconds,
  onHoursChange,
  onMinutesChange,
  onSecondsChange,
  editable,
}: Props) {
  const handleTimeChange = (
    value: string,
    onChange: (value: string) => void,
  ) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 2);

    if (numericValue === "" || Number(numericValue) <= 59) {
      onChange(numericValue);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={onHoursChange}
        onBlur={() => onHoursChange(hours.padStart(2, "0"))}
        selectTextOnFocus
        editable={editable}
        keyboardType="number-pad"
        maxLength={2}
      />

      <Text style={styles.separator}>:</Text>

      <TextInput
        style={styles.input}
        value={minutes}
        onChangeText={(value) => handleTimeChange(value, onMinutesChange)}
        onBlur={() => onMinutesChange(minutes.padStart(2, "0"))}
        selectTextOnFocus
        editable={editable}
        keyboardType="number-pad"
        maxLength={2}
      />

      <Text style={styles.separator}>:</Text>

      <TextInput
        style={styles.input}
        value={seconds}
        onChangeText={(value) => handleTimeChange(value, onSecondsChange)}
        onBlur={() => onSecondsChange(seconds.padStart(2, "0"))}
        selectTextOnFocus
        editable={editable}
        keyboardType="number-pad"
        maxLength={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    color: Colors.textPrimary,
    fontSize: 32,
    textAlign: "center",
    minWidth: 64,
    padding: Spacing.two,
  },
  separator: {
    color: Colors.textPrimary,
    fontSize: 32,
  },
});
