import { PrismaClient } from "@prisma/client";
import { NotificationRepository } from "../../domain/repositories/notification.repository.js";
import { Notification } from "../../domain/entities/notification.entity.js";

const prisma = new PrismaClient();

export class NotificationPrismaRepository implements NotificationRepository {
  async save(notification: Notification): Promise<void> {
    await prisma.notification.create({
      data: notification.toJSON(),
    });
  }

  async findByUserId(userId: string): Promise<Notification[]> {
    const data = await prisma.notification.findMany({
      where: { userId },
    });

    return data.map((n) => new Notification(n as any));
  }

  async markAsRead(id: string): Promise<void> {
    await prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }
}