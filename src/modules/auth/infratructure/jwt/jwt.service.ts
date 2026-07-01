import jwt, { SignOptions } from "jsonwebtoken";
import { TokenService, TokenPayload } from "../../domain/services/token.service.js";
import { jwtConfig } from "./jwt.config.js";

export class JwtService implements TokenService {
  generateAccessToken(payload: TokenPayload): string {
    const options: SignOptions = {
      expiresIn: jwtConfig.accessTokenExpiry as SignOptions["expiresIn"],
    };

    return jwt.sign(
      payload,
      jwtConfig.accessTokenSecret,
      options
    );
  }

  generateRefreshToken(payload: TokenPayload): string {
    const options: SignOptions = {
      expiresIn: jwtConfig.refreshTokenExpiry as SignOptions["expiresIn"],
    };

    return jwt.sign(
      payload,
      jwtConfig.refreshTokenSecret,
      options
    );
  }

  verifyAccessToken(token: string): TokenPayload {
    return jwt.verify(
      token,
      jwtConfig.accessTokenSecret
    ) as TokenPayload;
  }

  verifyRefreshToken(token: string): TokenPayload {
    return jwt.verify(
      token,
      jwtConfig.refreshTokenSecret
    ) as TokenPayload;
  }
}