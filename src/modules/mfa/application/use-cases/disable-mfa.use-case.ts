import { MfaRepository } from "../../domain/repositorries/mfa.repository.js";

export class DisableMfaUseCase {
  constructor(private repo: MfaRepository) {}

  async execute(userId: string) {
    await this.repo.delete(userId);
    return { success: true };
  }
}