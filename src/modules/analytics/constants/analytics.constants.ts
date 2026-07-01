export const ANALYTICS_QUEUE = "analytics";

export const ANALYTICS_EVENTS = {
  LOGIN_SUCCESS: "auth.login.success",
  LOGIN_FAILED: "auth.login.failed",
  LOGOUT: "auth.logout",

  USER_CREATED: "user.created",
  EMAIL_VERIFIED: "user.email.verified",

  ACCOUNT_LOCKED: "security.account.locked",
  ACCOUNT_UNLOCKED: "security.account.unlocked",

  PASSWORD_RESET: "security.password.reset",
  MFA_ENABLED: "security.mfa.enabled",
  MFA_DISABLED: "security.mfa.disabled",

  SECURITY_ALERT: "security.alert",
} as const;