export interface OAuthLoginDTO {
    provider: string;
  }
  
  export interface OAuthCallbackDTO {
    code: string;
    state: string;
    provider: string;
  }
  
  export interface LinkAccountDTO {
    userId: string;
    provider: string;
    providerAccountId: string;
  }
  
  export interface UnlinkAccountDTO {
    accountId: string;
  }