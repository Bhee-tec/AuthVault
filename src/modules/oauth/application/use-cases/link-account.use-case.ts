import { OAuthRepository } from "../../domain/repositories/oauth.repository.js";

export class LinkAccountUseCase {
  constructor(private repo: OAuthRepository) {}

  async execute(data: {
    userId: string;
    provider: string;
    providerAccountId: string;
  }) {
    return this.repo.createAccount(data);
  }
}