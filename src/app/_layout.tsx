import { Colors } from "@/constants/theme";
import { IntervalsHistoryProvider } from "@/context/TimerHistoryContext";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <IntervalsHistoryProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="intervals-history"
          options={{
            title: "Intervals History",
            headerStyle: {
              backgroundColor: Colors.background,
            },
            headerTintColor: Colors.accent,
            headerTitleStyle: {
              color: Colors.accent,
            },
          }}
        />
        <Stack.Screen
          name="stopwatch-history"
          options={{
            title: "Stopwatch History",
            headerStyle: {
              backgroundColor: Colors.background,
            },
            headerTintColor: Colors.accent,
            headerTitleStyle: {
              color: Colors.accent,
            },
          }}
        />
      </Stack>
      <Toast position="top" topOffset={60} />
    </IntervalsHistoryProvider>
  );
}
