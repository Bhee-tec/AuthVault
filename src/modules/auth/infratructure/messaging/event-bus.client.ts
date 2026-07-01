import { Queue } from "bullmq";
import { redisClient } from "../redis/session.store.js";

export class EventBusClient {
  private queue: Queue;

  constructor() {
    this.queue = new Queue("auth-events", {
      connection: redisClient as any,
    });
  }

  async emit(event: string, payload: any) {
    await this.queue.add(event, {
      event,
      payload,
      timestamp: Date.now(),
    });
  }
}