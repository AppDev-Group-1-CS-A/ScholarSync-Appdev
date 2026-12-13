import type { CapacitorConfig } from "@capacitor/cli";

const serverUrl = process.env.CAPACITOR_SERVER_URL;

const config: CapacitorConfig = {
  appId: "com.scholarsync.app",
  appName: "ScholarSync",
  webDir: "capacitor-www",
  server: {
    ...(serverUrl ? { url: serverUrl } : {}),
    androidScheme: "http",
    cleartext: true,
    allowNavigation: ["*"],
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
