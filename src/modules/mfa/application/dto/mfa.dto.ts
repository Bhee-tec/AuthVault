export interface EnableMfaDto {
    userId: string;
    email: string;
  }
  
  export interface VerifyMfaDto {
    userId: string;
    token: string;
  }
  
  export interface DisableMfaDto {
    userId: string;
  }