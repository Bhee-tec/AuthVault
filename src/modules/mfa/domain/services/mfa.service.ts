import speakeasy from "speakeasy";

export class MfaService {
  generateSecret(email: string) {
    return speakeasy.generateSecret({
      name: `AuthVault (${email})`,
      length: 32,
    });
  }

  verifyToken(secret: string, token: string) {
    return speakeasy.totp.verify({
      secret,
      encoding: "base32",
      token,
      window: 1,
    });
  }
}