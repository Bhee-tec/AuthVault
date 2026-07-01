import { OAuthRepository } from "../../domain/repositories/oauth.repository.js";

export class OAuthCallbackUseCase {
  constructor(
    private repo: OAuthRepository,
    private userRepo: any,
    private oauthProvider: any,
    private authService: any
  ) {}

  async execute(provider: string, code: string, state: string) {
    const storedState = await this.repo.findState(state);

    if (!storedState || storedState.provider !== provider) {
      throw new Error("Invalid OAuth state");
    }

    await this.repo.deleteState(state);

    const tokenData = await this.oauthProvider.getTokens(code);
    const profile = await this.oauthProvider.getProfile(tokenData);

    let account = await this.repo.findAccount(
      provider,
      profile.id
    );

    let userId = account?.userId;

    if (!account) {
      const user = await this.userRepo.create({
        email: profile.email,
        name: profile.name
      });

      userId = user.id;

      account = await this.repo.createAccount({
        userId,
        provider,
        providerAccountId: profile.id,
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token,
        expiresAt: tokenData.expiry_date
      });
    }

    const tokens = await this.authService.issueTokens(userId);

    return {
      userId,
      tokens
    };
  }
}