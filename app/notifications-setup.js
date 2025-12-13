import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { Platform } from "react-native";

export function useNotificationsSetup() {
  useEffect(() => {
    async function setup() {
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
        }),
      });

      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        console.log("Notification permission not granted.");
        return;
      }

      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("daily", {
          name: "Daily Reminders",
          importance: Notifications.AndroidImportance.HIGH,
        });
      }
    }

    setup();
  }, []);
}

export default function NotificationsSetupPlaceholder() {
  return null;
}
