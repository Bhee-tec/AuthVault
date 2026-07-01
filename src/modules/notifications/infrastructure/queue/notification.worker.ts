import { Worker } from "bullmq";
import { connection } from "./connection.js";
import { EmailProvider } from "../email/email.provider.js";
import { SmsProvider } from "../sms/sms.provider.js";
import { PushProvider } from "../push/push.provider.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const email = new EmailProvider();
const sms = new SmsProvider();
const push = new PushProvider();

export const notificationWorker = new Worker(
  "notifications",
  async (job) => {
    const data = job.data;

    const user = await prisma.user.findUnique({
      where: { id: data.userId },
    });

    if (!user) throw new Error("User not found");

    try {
      // =========================
      // EMAIL
      // =========================
      if (data.type === "EMAIL") {
        await email.sendEmail(
          user.email,
          data.title,
          data.message
        );
      }

      // =========================
      // SMS
      // =========================
      if (data.type === "SMS") {
        if (!user.phone) {
          throw new Error("User phone is missing");
        }

        await sms.sendSms(
          user.phone,
          data.message
        );
      }

      // =========================
      // PUSH
      // =========================
      if (data.type === "PUSH") {
        if (!user.deviceToken) {
          throw new Error("User device token is missing");
        }

        await push.sendPush(
          user.deviceToken,
          data.title,
          data.message
        );
      }

      // =========================
      // SAVE SUCCESS
      // =========================
      await prisma.notification.create({
        data: {
          id: crypto.randomUUID(),
          userId: data.userId,
          type: data.type,
          title: data.title,
          message: data.message,
          status: "SENT",
          isRead: false,
          createdAt: new Date(),
        },
      });

      return { success: true };
    } catch (err) {
      // =========================
      // SAVE FAILURE
      // =========================
      await prisma.notification.create({
        data: {
          id: crypto.randomUUID(),
          userId: data.userId,
          type: data.type,
          title: data.title,
          message: data.message,
          status: "FAILED",
          isRead: false,
          createdAt: new Date(),
        },
      });

      throw err;
    }
  },
  {
    connection, // ✅ FIXED
  }
);