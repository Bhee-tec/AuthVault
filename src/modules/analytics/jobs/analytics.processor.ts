import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const analyticsProcessor = async (job: any) => {
  switch (job.name) {
    case "track-login":
      return prisma.loginAnalytics.create({
        data: job.data,
      });

    case "track-activity":
      return prisma.userActivity.create({
        data: job.data,
      });

    case "track-security":
      return prisma.securityMetric.create({
        data: job.data,
      });

    default:
      throw new Error(`Unknown job: ${job.name}`);
  }
};