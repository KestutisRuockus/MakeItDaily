import { Colors, Spacing } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  description?: string;
  icon: keyof typeof Ionicons.glyphMap;
  pathname: Href;
};

export default function OverviewCard({
  title,
  description,
  icon,
  pathname,
}: Props) {
  return (
    <Pressable
      onPress={() => router.push(pathname)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.content}>
        <View style={styles.leftContent}>
          <Ionicons name={icon} size={28} color={Colors.accent} />
          <View style={styles.textContainer}>
            <Text style={styles.title}>{title}</Text>
            {description && (
              <Text style={styles.description}>{description}</Text>
            )}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.textPrimary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
    flex: 1,
  },
  card: {
    backgroundColor: Colors.surface,
    padding: Spacing.three,
    borderRadius: Spacing.two,
  },
  textContainer: {
    flexDirection: "column",
    gap: Spacing.one,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 18,
  },
  description: {
    color: Colors.textSecondary,
  },
  cardPressed: {
    opacity: 0.5,
  },
});
