import { Colors, Spacing } from "@/constants/theme";
import React, { useEffect } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../ui/PrimaryButton";
import { ScreenContainer } from "../ui/ScreenContainer";
import { Title } from "../ui/Title";
import { CountdownTimeInput } from "./CountdownTimeInput";

export function Countdown() {
  const [timer, setTimer] = React.useState<number>(0);
  const [timerStopped, setTimerStopped] = React.useState<boolean>(true);
  const [initialTime, setInitialTime] = React.useState<number>(0);

  const [hours, setHours] = React.useState("00");
  const [minutes, setMinutes] = React.useState("00");
  const [seconds, setSeconds] = React.useState("00");

  useEffect(() => {
    if (!timerStopped) {
      const endTime = Date.now() + timer;

      const interval = setInterval(() => {
        const remainingTime = Math.max(0, endTime - Date.now());

        setTimer(remainingTime);
        updateInputTime(remainingTime);

        if (remainingTime === 0) {
          setTimerStopped(true);
        }
      }, 10);

      return () => clearInterval(interval);
    }
  }, [timerStopped]);

  const updateTime = (
    newHours: string,
    newMinutes: string,
    newSeconds: string,
  ) => {
    const totalMilliseconds =
      (Number(newHours) * 3600 + Number(newMinutes) * 60 + Number(newSeconds)) *
      1000;

    setHours(newHours);
    setMinutes(newMinutes);
    setSeconds(newSeconds);

    setInitialTime(totalMilliseconds);
    setTimer(totalMilliseconds);
  };

  const updateInputTime = (milliseconds: number) => {
    const totalSeconds = Math.ceil(milliseconds / 1000);

    const newHours = Math.floor(totalSeconds / 3600);
    const newMinutes = Math.floor((totalSeconds % 3600) / 60);
    const newSeconds = totalSeconds % 60;

    setHours(String(newHours).padStart(2, "0"));
    setMinutes(String(newMinutes).padStart(2, "0"));
    setSeconds(String(newSeconds).padStart(2, "0"));
  };

  const startTimer = () => {
    Keyboard.dismiss();
    setTimerStopped(false);
  };

  const pauseTimer = () => {
    Keyboard.dismiss();
    setTimerStopped(true);
  };

  const resetTimer = () => {
    setTimer(initialTime);
    updateInputTime(initialTime);
    setTimerStopped(true);
  };

  const canPause = timer > 0 && !timerStopped;
  const canReset = timer !== initialTime && timerStopped;
  const hasTime = timer > 0;

  return (
    <ScreenContainer>
      <Title>Countdown</Title>

      <View style={styles.countdownContainer}>
        <CountdownTimeInput
          hours={hours}
          minutes={minutes}
          seconds={seconds}
          onHoursChange={(value) => updateTime(value, minutes, seconds)}
          onMinutesChange={(value) => updateTime(hours, value, seconds)}
          onSecondsChange={(value) => updateTime(hours, minutes, value)}
          editable={timerStopped}
        />
        {!hasTime && (
          <Text style={styles.messageText}>
            Set a time to start the countdown.
          </Text>
        )}
        <View style={styles.centerBtns}>
          <PrimaryButton
            onPress={startTimer}
            text="Start"
            disabled={!hasTime || !timerStopped}
          />

          {canPause && <PrimaryButton onPress={pauseTimer} text="Pause" />}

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
  centerBtns: {
    justifyContent: "center",
    flexDirection: "row",
    gap: Spacing.three,
  },
  messageText: {
    color: Colors.textSecondary,
  },
});
