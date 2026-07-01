import { MfaDevice } from "../entities/mfa-device.entity.js";

export interface MfaRepository {
  create(device: MfaDevice): Promise<MfaDevice>;
  findByUserId(userId: string): Promise<MfaDevice | null>;
  update(device: MfaDevice): Promise<MfaDevice>;
  delete(userId: string): Promise<void>;
}