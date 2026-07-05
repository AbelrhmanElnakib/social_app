"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fireBasePushNotificationProvider = void 0;
const firebase_service_1 = require("./firebase.service");
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
let config = {};
try {
    const jsonPath = node_path_1.default.resolve(__dirname, "../../../config/social-app-5e16c-firebase-adminsdk-fbsvc-dcb3a10877.json");
    console.log("Current dirname:", __dirname);
    console.log("JSON Path:", jsonPath);
    console.log("Exists:", node_fs_1.default.existsSync(jsonPath));
    config = JSON.parse(node_fs_1.default.readFileSync(jsonPath, "utf8"));
    console.log("Project ID:", config.project_id);
}
catch (error) {
    console.error(error);
}
exports.fireBasePushNotificationProvider = new firebase_service_1.FirebasePushNotificationProvider(config);
