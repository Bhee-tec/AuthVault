import { SessionStore } from "../../infratructure/redis/session.store.js";

export class ValidateSessionUseCase {
  constructor(private sessionStore: SessionStore) {}

  async execute(sessionId: string) {
    const session = await this.sessionStore.get(sessionId);

    if (!session) {
      return { valid: false };
    }

    return {
      valid: true,
      session,
    };
  }
}