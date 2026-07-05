import AsyncStorage from "@react-native-async-storage/async-storage";
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import type { StateStorage } from "zustand/middleware";

export const zustandAsyncStorage: StateStorage = {
  getItem: async (name) => {
    return (await AsyncStorage.getItem(name)) ?? null;
  },
  setItem: async (name, value) => {
    await AsyncStorage.setItem(name, value);
  },
  removeItem: async (name) => {
    await AsyncStorage.removeItem(name);
  },
};

export const STORAGE_KEYS = {
  profile: "spartan.profile",
  exams: "spartan.exams",
  workoutLogs: "spartan.workoutLogs",
  runLogs: "spartan.runLogs",
  foodLogs: "spartan.foodLogs",
  settings: "spartan.settings",
} as const;

export async function exportAllData(): Promise<string> {
  const keys = Object.values(STORAGE_KEYS);
  const entries = await AsyncStorage.multiGet(keys);
  const data: Record<string, unknown> = {};
  for (const [key, value] of entries) {
    if (value) {
      try {
        data[key] = JSON.parse(value);
      } catch {
        data[key] = value;
      }
    }
  }
  return JSON.stringify(data, null, 2);
}

export async function exportAndShareData(): Promise<void> {
  const json = await exportAllData();
  const file = new File(Paths.cache, `spartan-trainer-export-${Date.now()}.json`);
  file.create();
  file.write(json);
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, {
      mimeType: "application/json",
      dialogTitle: "Export Spartan Trainer Data",
    });
  }
}
