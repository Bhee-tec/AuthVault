import { Worker } from "bullmq";
import { analyticsProcessor } from "./analytics.processor.js";
import { analyticsDLQ } from "./analytics.dlq.js";

export const analyticsWorker = new Worker(
  "analytics",
  async (job) => {
    try {
      console.log(`[Analytics Worker] Processing ${job.name}`);

      const result = await analyticsProcessor(job);

      return result;
    } catch (error: any) {
      console.error(
        `[Analytics Worker] Failed job ${job.id}`,
        error,
      );

      // Send to DLQ for inspection
      await analyticsDLQ.add("failed-job", {
        name: job.name,
        data: job.data,
        error: error.message,
        failedAt: new Date(),
      });

      throw error;
    }
  },
  {
    connection: {
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: Number(process.env.REDIS_PORT || 6379),
    },

    concurrency: 100,

    limiter: {
      max: 200,
      duration: 1000,
    },
  },
);