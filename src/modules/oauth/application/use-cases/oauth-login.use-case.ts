import { OAuthService } from "../../domain/services/oauth.service.js";
import { OAuthRepository } from "../../domain/repositories/oauth.repository.js";

export class OAuthLoginUseCase {
  constructor(
    private oauthService: OAuthService,
    private repo: OAuthRepository
  ) {}

  async execute(provider: string, authUrlBuilder: (state: string) => string) {
    const state = this.oauthService.generateState();

    await this.repo.saveState({
      state,
      provider,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    });

    return {
      url: authUrlBuilder(state),
      state
    };
  }
}