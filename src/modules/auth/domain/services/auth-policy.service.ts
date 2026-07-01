export interface AuthPolicyService {
    canLogin(userId: string): Promise<boolean>;
    isBlocked(userId: string): Promise<boolean>;
    recordFailedAttempt(userId: string): Promise<void>;
  }