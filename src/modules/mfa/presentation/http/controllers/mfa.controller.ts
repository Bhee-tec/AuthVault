import { Request, Response, RequestHandler } from "express";
import { EnableMfaUseCase } from "../../../application/use-cases/enable-mfa.use-case.js";
import { VerifyMfaUseCase } from "../../../application/use-cases/verify-mfa.use-case.js";
import { DisableMfaUseCase } from "../../../application/use-cases/disable-mfa.use-case.js";

/**
 * Extend Express Request safely for auth context
 */
type AuthRequest = Request & {
  user: {
    id: string;
    email: string;
  };
};

export class MfaController {
  constructor(
    private enableMfa: EnableMfaUseCase,
    private verifyMfa: VerifyMfaUseCase,
    private disableMfa: DisableMfaUseCase
  ) {}

  /**
   * ENABLE MFA
   */
  enable: RequestHandler = async (req: Request, res: Response) => {
    const { id: userId, email } = (req as AuthRequest).user;

    const result = await this.enableMfa.execute(userId, email);

    res.json({
      success: true,
      data: result,
    });
  };

  /**
   * VERIFY MFA CODE
   */
  verify: RequestHandler = async (req: Request, res: Response) => {
    const { id: userId } = (req as AuthRequest).user;
    const { token } = req.body;

    const result = await this.verifyMfa.execute(userId, token);

    res.json({
      success: true,
      data: result,
    });
  };

  /**
   * DISABLE MFA
   */
  disable: RequestHandler = async (req: Request, res: Response) => {
    const { id: userId } = (req as AuthRequest).user;

    const result = await this.disableMfa.execute(userId);

    res.json({
      success: true,
      data: result,
    });
  };
}