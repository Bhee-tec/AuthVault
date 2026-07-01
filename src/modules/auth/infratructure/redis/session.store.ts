import * as Redis from "ioredis";

export const redisClient = new (Redis as any)(
  process.env.REDIS_URL as string
);

export class SessionStore {
  private prefix = "auth:session:";

  async set(sessionId: string, data: any, ttlSeconds: number) {
    await redisClient.set(
      this.prefix + sessionId,
      JSON.stringify(data),
      "EX",
      ttlSeconds
    );
  }

  async get(sessionId: string) {
    const data = await redisClient.get(this.prefix + sessionId);
    return data ? JSON.parse(data) : null;
  }

  async delete(sessionId: string) {
    await redisClient.del(this.prefix + sessionId);
  }

  async deleteByUser(userId: string) {
    const keys = await redisClient.keys(`${this.prefix}*`);

    for (const key of keys) {
      const raw = await redisClient.get(key);
      if (!raw) continue;

      const session = JSON.parse(raw);
      if (session.userId === userId) {
        await redisClient.del(key);
      }
    }
  }
}