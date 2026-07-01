import { NotificationRepository } from "../repositories/notification.repository.js";
import { Notification } from "../entities/notification.entity.js";

export class NotificationService {
  constructor(private repo: NotificationRepository) {}

  async create(notification: Notification) {
    return this.repo.save(notification);
  }

  async getUserNotifications(userId: string) {
    return this.repo.findByUserId(userId);
  }

  async markAsRead(id: string) {
    return this.repo.markAsRead(id);
  }
}