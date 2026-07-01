import crypto from "crypto";

export class OAuthService {
  generateState(): string {
    return crypto.randomBytes(32).toString("hex");
  }

  isStateValid(state: string, storedState: string): boolean {
    return state === storedState;
  }

  isExpired(expiresAt: Date): boolean {
    return new Date() > expiresAt;
  }
}