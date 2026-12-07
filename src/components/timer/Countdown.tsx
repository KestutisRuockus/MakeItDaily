import { Spacing } from "@/constants/theme";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { FormattedTime } from "../ui/FormattedTime";
import { PrimaryButton } from "../ui/PrimaryButton";
import { ScreenContainer } from "../ui/ScreenContainer";
import { Title } from "../ui/Title";

export function Countdown() {
  const [timer, setTimer] = React.useState<number>(2000);
  const [timerStopped, setTimerStopped] = React.useState<boolean>(true);
  const [initialTime, setInitialTime] = React.useState<number>(2000);

  useEffect(() => {
    if (!timerStopped) {
      const endTime = Date.now() + timer;

      const interval = setInterval(() => {
        const remainingTime = Math.max(0, endTime - Date.now());

        setTimer(remainingTime);

        if (remainingTime === 0) {
          setTimerStopped(true);
        }
      }, 10);

      return () => clearInterval(interval);
    }
  }, [timerStopped]);

  const toggleTimer = () => {
    setTimerStopped(!timerStopped);
  };

  const resetTimer = () => {
    setTimer(initialTime);
    setTimerStopped(true);
  };

  const canStart = timer > 0 && timerStopped;
  const canPause = timer > 0 && !timerStopped;
  const canReset = timer !== initialTime && timerStopped;

  return (
    <ScreenContainer>
      <Title>Countdown</Title>
      <View style={styles.countdownContainer}>
        <View style={styles.timer}>
          <FormattedTime time={timer} large />
        </View>

        <View style={styles.centerBtns}>
          {canStart && <PrimaryButton onPress={toggleTimer} text="Start" />}

          {canPause && <PrimaryButton onPress={toggleTimer} text="Pause" />}

          {canReset && <PrimaryButton onPress={resetTimer} text="Reset" />}
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  countdownContainer: {
    alignItems: "center",
    justifyContent: "flex-end",
    flex: 1,
    paddingHorizontal: Spacing.two,
    gap: Spacing.two,
    maxHeight: "60%",
    width: "100%",
  },
  timer: {},
  centerBtns: {
    justifyContent: "center",
    flexDirection: "row",
    gap: Spacing.three,
  },
});
