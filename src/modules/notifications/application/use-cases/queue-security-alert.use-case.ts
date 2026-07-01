import { notificationQueue } from "../../infrastructure/queue/notification.queue.js";
import { QueueNotificationDTO } from "../dto/notification.dto.js";

export class QueueSecurityAlertUseCase {
  async execute(data: QueueNotificationDTO) {
    await notificationQueue.add("security", data, {
      attempts: 5,
      backoff: { type: "exponential", delay: 1000 },
    });

    return { status: "queued" };
  }
}