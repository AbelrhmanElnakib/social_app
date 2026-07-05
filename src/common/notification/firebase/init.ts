import { FirebasePushNotificationProvider } from "./firebase.service";
import fs from "node:fs";
import path from "node:path";

let config = {};

try {
  const jsonPath = path.resolve(
    __dirname,
    "../../../config/social-app-5e16c-firebase-adminsdk-fbsvc-dcb3a10877.json"
  );

  console.log("Current dirname:", __dirname);
  console.log("JSON Path:", jsonPath);
  console.log("Exists:", fs.existsSync(jsonPath));

  config = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  console.log("Project ID:", (config as any).project_id);
} catch (error) {
  console.error(error);
}

export const fireBasePushNotificationProvider =
  new FirebasePushNotificationProvider(config);