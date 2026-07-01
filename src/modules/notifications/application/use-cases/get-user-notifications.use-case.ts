import { NotificationService } from "../../domain/services/notification.service.js";

export class GetUserNotificationsUseCase {
  constructor(private service: NotificationService) {}

  async execute(userId: string) {
    return this.service.getUserNotifications(userId);
  }
}