import { PrismaClient } from "@prisma/client";
import { EventEmitter } from "events";

export class RegistrationEventListener {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly eventBus: EventEmitter,
  ) {}

  register() {
    this.eventBus.on(
      "user.created",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "REGISTER",
            metadata: {
              email: payload.email,
            },
          },
        });
      },
    );

    this.eventBus.on(
      "user.email.verified",
      async (payload) => {
        await this.prisma.userActivity.create({
          data: {
            userId: payload.userId,
            type: "EMAIL_VERIFIED",
            metadata: {},
          },
        });
      },
    );
  }
}