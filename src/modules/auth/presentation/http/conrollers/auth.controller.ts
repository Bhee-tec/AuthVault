import { Request, Response } from "express";
import { validationResult } from "express-validator";

import { LoginUseCase } from "../../../application/use-cases/login.use-case.js";
import { LogoutUseCase } from "../../../application/use-cases/logout.use-case.js";
import { RefreshTokenUseCase } from "../../../application/use-cases/refresh-token.use-case.js";

export class AuthController {
  constructor(
    private loginUseCase: LoginUseCase,
    private logoutUseCase: LogoutUseCase,
    private refreshUseCase: RefreshTokenUseCase
  ) {}

  async login(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json(errors.array());

    const result = await this.loginUseCase.execute({
      email: req.body.email,
      password: req.body.password,
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
    });

    return res.json(result);
  }

  async logout(req: any, res: Response) {
    const user = req.user;

    await this.logoutUseCase.execute(user.sessionId, user.userId);

    return res.json({ success: true });
  }

  async refresh(req: Request, res: Response) {
    const result = await this.refreshUseCase.execute(
      req.body.refreshToken
    );

    return res.json(result);
  }
}