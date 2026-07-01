import jwt from "jsonwebtoken";

export class AppleProvider {
  async getAuthUrl(state: string) {
    return `https://appleid.apple.com/auth/authorize?response_type=code&client_id=${process.env.APPLE_CLIENT_ID}&state=${state}&scope=name%20email&redirect_uri=${process.env.APPLE_REDIRECT_URI}`;
  }

  async getTokens(code: string) {
    return {
      access_token: code,
      id_token: code
    };
  }

  async getProfile(idToken: string) {
    const decoded = jwt.decode(idToken);
    return decoded;
  }
}