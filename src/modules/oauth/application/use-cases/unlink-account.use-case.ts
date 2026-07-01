import { OAuthRepository } from "../../domain/repositories/oauth.repository.js";

export class UnlinkAccountUseCase {
  constructor(private repo: OAuthRepository) {}

  async execute(accountId: string) {
    return this.repo.deleteAccount(accountId);
  }
}