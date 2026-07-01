import { MfaRepository } from "../../domain/repositorries/mfa.repository.js";
import { MfaService } from "../../domain/services/mfa.service.js";

export class VerifyMfaUseCase {
  constructor(
    private repo: MfaRepository,
    private mfaService: MfaService
  ) {}

  async execute(userId: string, token: string) {
    const device = await this.repo.findByUserId(userId);
    if (!device) throw new Error("MFA not enabled");

    const valid = this.mfaService.verifyToken(device.secret, token);

    if (!valid) throw new Error("Invalid MFA code");

    const verified = device.verify();

    await this.repo.update(verified);

    return { success: true };
  }
}