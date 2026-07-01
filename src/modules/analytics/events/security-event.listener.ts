import { PrismaClient } from "@prisma/client";
import { EventEmitter } from "events";

export class SecurityEventListener {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly eventBus: EventEmitter,
  ) {}

  register() {
    this.eventBus.on(
      "security.account.locked",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "ACCOUNT_LOCKED",
            metadata: {
              reason: payload.reason,
            },
          },
        });

        await this.prisma.securityMetric.create({
          data: {
            type: "ACCOUNT_LOCK",
            value: 1,
          },
        });
      },
    );

    this.eventBus.on(
      "security.account.unlocked",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "ACCOUNT_UNLOCKED",
            metadata: {},
          },
        });
      },
    );

    this.eventBus.on(
      "security.password.reset",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "PASSWORD_RESET",
            metadata: {},
          },
        });
      },
    );

    this.eventBus.on(
      "security.mfa.enabled",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "MFA_ENABLED",
            metadata: {},
          },
        });
      },
    );

    this.eventBus.on(
      "security.mfa.disabled",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "MFA_DISABLED",
            metadata: {},
          },
        });
      },
    );

    this.eventBus.on(
      "security.alert",
      async (payload) => {
        await this.prisma.securityMetric.create({
          data: {
            type: payload.type,
            value: 1,
          },
        });
      },
    );
  }
}