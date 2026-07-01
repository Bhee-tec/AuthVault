import { PrismaClient } from "@prisma/client";
import { EventEmitter } from "events";

export class LoginEventListener {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly eventBus: EventEmitter,
  ) {}

  register() {
    this.eventBus.on(
      "auth.login.success",
      async (payload) => {
        await this.prisma.loginAnalytics.create({
          data: {
            userId: payload.userId,
            ipAddress: payload.ipAddress,
            userAgent: payload.userAgent,
            successful: true,
          },
        });

        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "LOGIN",
            metadata: {
              ipAddress: payload.ipAddress,
            },
          },
        });
      },
    );

    this.eventBus.on(
      "auth.login.failed",
      async (payload) => {
        await this.prisma.loginAnalytics.create({
          data: {
            userId: payload.userId ?? "anonymous",
            ipAddress: payload.ipAddress,
            userAgent: payload.userAgent,
            successful: false,
          },
        });
      },
    );

    this.eventBus.on(
      "auth.logout",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "LOGOUT",
            metadata: {},
          },
        });
      },
    );
  }
}