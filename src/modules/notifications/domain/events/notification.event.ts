import { NotificationType } from "../entities/notification.entity.js";

export interface NotificationEvent {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
}