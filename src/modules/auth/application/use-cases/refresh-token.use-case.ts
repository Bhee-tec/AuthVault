import { JwtService } from "../../infratructure/jwt/jwt.service.js";
import { SessionStore } from "../../infratructure/redis/session.store.js";
import { AuthEventPublisher } from "../events/auth-event.publisher.js";

export class RefreshTokenUseCase {
  constructor(
    private jwtService: JwtService,
    private sessionStore: SessionStore,
    private eventPublisher: AuthEventPublisher
  ) {}

  async execute(refreshToken: string) {
    const payload = this.jwtService.verifyRefreshToken(refreshToken);

    const session = await this.sessionStore.get(payload.sessionId!);

    if (!session) {
      throw new Error("Session expired");
    }

    const newAccessToken = this.jwtService.generateAccessToken({
      userId: payload.userId,
      sessionId: payload.sessionId,
    });

    await this.eventPublisher.publish("TOKEN_REFRESH", {
      userId: payload.userId,
      sessionId: payload.sessionId,
    });

    return {
      accessToken: newAccessToken,
    };
  }
}