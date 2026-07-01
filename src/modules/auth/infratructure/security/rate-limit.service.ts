const attempts = new Map<string, { count: number; lastAttempt: number }>();

export class RateLimitService {
  private maxAttempts = 5;
  private windowMs = 10 * 60 * 1000; // 10 min

  isBlocked(key: string): boolean {
    const record = attempts.get(key);

    if (!record) return false;

    const isExpired = Date.now() - record.lastAttempt > this.windowMs;

    if (isExpired) {
      attempts.delete(key);
      return false;
    }

    return record.count >= this.maxAttempts;
  }

  recordFailure(key: string) {
    const record = attempts.get(key);

    if (!record) {
      attempts.set(key, { count: 1, lastAttempt: Date.now() });
      return;
    }

    record.count += 1;
    record.lastAttempt = Date.now();
  }

  reset(key: string) {
    attempts.delete(key);
  }
}