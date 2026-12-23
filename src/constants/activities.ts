import { ActivityColors } from "@/constants/theme";

export type Activity = "walking" | "running" | "cycling" | "swimming" | "other";

export const activities = [
  {
    id: "walking",
    name: "Walking",
    icon: "footsteps-outline",
    color: ActivityColors.walking,
  },
  {
    id: "running",
    name: "Running",
    icon: "fitness-outline",
    color: ActivityColors.running,
  },
  {
    id: "cycling",
    name: "Cycling",
    icon: "bicycle-outline",
    color: ActivityColors.cycling,
  },
  {
    id: "swimming",
    name: "Swimming",
    icon: "water-outline",
    color: ActivityColors.swimming,
  },
  {
    id: "other",
    name: "Other",
    icon: "ellipsis-horizontal-circle-outline",
    color: ActivityColors.other,
  },
] as const;

export function getActivity(activityId: Activity) {
  return activities.find((activity) => activity.id === activityId);
}
