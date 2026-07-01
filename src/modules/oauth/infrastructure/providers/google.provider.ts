import { OAuth2Client } from "google-auth-library";

export class GoogleProvider {
  private client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  getAuthUrl(state: string) {
    return this.client.generateAuthUrl({
      scope: ["openid", "email", "profile"],
      state
    });
  }

  async getTokens(code: string) {
    const { tokens } = await this.client.getToken(code);
    return tokens;
  }

  async getProfile(idToken: string) {
    const ticket = await this.client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    return ticket.getPayload();
  }
}