import { NotificationType } from "../../domain/entities/notification.entity.js";

export interface QueueNotificationDTO {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
}