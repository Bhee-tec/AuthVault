import { notificationQueue } from "../../infrastructure/queue/notification.queue.js";
import { QueueNotificationDTO } from "../dto/notification.dto.js";

export class QueueEmailUseCase {
  async execute(data: QueueNotificationDTO) {
    await notificationQueue.add("email", data, {
      attempts: 3,
      backoff: { type: "exponential", delay: 2000 },
    });

    return { status: "queued" };
  }
}