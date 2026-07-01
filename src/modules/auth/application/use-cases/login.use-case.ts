import crypto from "crypto";

import { LoginDto } from "../dto/login.dto.js";
import { AuthResponseDto } from "../dto/auth-response.dto.js";

import { UserModuleClient } from "../../integration/user.module.client.js";
import { PasswordService } from "../../infratructure//security/password.service.js";
import { JwtService } from "../../infratructure/jwt/jwt.service.js";
import { SessionStore } from "../../infratructure/redis/session.store.js";

import { AuthEventRouter } from "../events/auth-event.router.js";

export class LoginUseCase {
  constructor(
    private userClient: UserModuleClient,
    private passwordService: PasswordService,
    private jwtService: JwtService,
    private sessionStore: SessionStore,
    private eventRouter: AuthEventRouter
  ) {}

  async execute(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.userClient.getUserByEmail(dto.email);

    if (!user) {
      await this.eventRouter.route("LOGIN_FAILED", {
        email: dto.email,
        reason: "USER_NOT_FOUND",
      });

      throw new Error("Invalid credentials");
    }

    const isValid = await this.passwordService.compare(
      dto.password,
      user.password
    );

    if (!isValid) {
      await this.eventRouter.route("LOGIN_FAILED", {
        userId: user.id,
        reason: "INVALID_PASSWORD",
      });

      throw new Error("Invalid credentials");
    }

    const sessionId = crypto.randomUUID();

    const accessToken = this.jwtService.generateAccessToken({
      userId: user.id,
      sessionId,
    });

    const refreshToken = this.jwtService.generateRefreshToken({
      userId: user.id,
      sessionId,
    });

    await this.sessionStore.set(
      sessionId,
      {
        userId: user.id,
        userAgent: dto.userAgent,
        ipAddress: dto.ipAddress,
      },
      60 * 60 * 24 // 1 day
    );

    await this.eventRouter.route("LOGIN_SUCCESS", {
      userId: user.id,
      sessionId,
      email: user.email,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }
}