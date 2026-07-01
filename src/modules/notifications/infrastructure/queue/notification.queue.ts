import { Queue } from "bullmq";
import { redis } from "./connection.js";

export const notificationQueue = new Queue("notifications", {
  connection: redis,
});