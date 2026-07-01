import QRCode from "qrcode";
import { MfaRepository } from "../../domain/repositorries/mfa.repository.js";
import { MfaService } from "../../domain/services/mfa.service.js";

export class EnableMfaUseCase {
  constructor(
    private repo: MfaRepository,
    private mfaService: MfaService
  ) {}

  async execute(userId: string, email: string) {
    const secretObj = this.mfaService.generateSecret(email);

    const otpAuthUrl = secretObj.otpauth_url!;
    const qrCode = await QRCode.toDataURL(otpAuthUrl);

    const device = await this.repo.create({
      id: crypto.randomUUID(),
      userId,
      secret: secretObj.base32,
      type: "TOTP",
      isVerified: false,
      createdAt: new Date(),
    } as any);

    return {
      secret: secretObj.base32,
      qrCode,
      device,
    };
  }
}