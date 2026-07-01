import { OAuthAccount, OAuthState } from "@prisma/client";

export interface OAuthRepository {
  createAccount(data: Partial<OAuthAccount>): Promise<OAuthAccount>;

  findAccount(
    provider: string,
    providerAccountId: string
  ): Promise<OAuthAccount | null>;

  findAccountsByUser(userId: string): Promise<OAuthAccount[]>;

  deleteAccount(id: string): Promise<OAuthAccount>;

  saveState(data: Partial<OAuthState>): Promise<OAuthState>;

  findState(state: string): Promise<OAuthState | null>;

  deleteState(state: string): Promise<OAuthState>;
}