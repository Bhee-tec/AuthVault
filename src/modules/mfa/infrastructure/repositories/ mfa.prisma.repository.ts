import { PrismaClient } from "@prisma/client";
import { MfaRepository } from "../../domain/repositorries/mfa.repository.js";
import { MfaDevice } from "../../domain/entities/mfa-device.entity.js";

const prisma = new PrismaClient();

export class MfaPrismaRepository implements MfaRepository {
  async create(device: any): Promise<MfaDevice> {
    const created = await prisma.mfaDevice.create({ data: device });

    return new MfaDevice(
      created.id,
      created.userId,
      created.secret,
      created.type as any,
      created.isVerified,
      created.createdAt
    );
  }

  async findByUserId(userId: string): Promise<MfaDevice | null> {
    const device = await prisma.mfaDevice.findFirst({ where: { userId } });
    if (!device) return null;

    return new MfaDevice(
      device.id,
      device.userId,
      device.secret,
      device.type as any,
      device.isVerified,
      device.createdAt
    );
  }

  async update(device: MfaDevice): Promise<MfaDevice> {
    const updated = await prisma.mfaDevice.update({
      where: { id: device.id },
      data: {
        secret: device.secret,
        isVerified: device.isVerified,
      },
    });

    return new MfaDevice(
      updated.id,
      updated.userId,
      updated.secret,
      updated.type as any,
      updated.isVerified,
      updated.createdAt
    );
  }

  async delete(userId: string): Promise<void> {
    await prisma.mfaDevice.deleteMany({ where: { userId } });
  }
}