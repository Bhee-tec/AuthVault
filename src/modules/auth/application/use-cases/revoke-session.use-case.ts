import { SessionStore } from "../../infratructure/redis/session.store.js";
import { AuthEventPublisher } from "../events/auth-event.publisher.js";

export class RevokeSessionUseCase {
  constructor(
    private sessionStore: SessionStore,
    private eventPublisher: AuthEventPublisher
  ) {}

  async execute(sessionId: string, userId: string) {
    await this.sessionStore.delete(sessionId);

    await this.eventPublisher.publish("SESSION_REVOKED", {
      sessionId,
      userId,
    });

    return { success: true };
  }
}