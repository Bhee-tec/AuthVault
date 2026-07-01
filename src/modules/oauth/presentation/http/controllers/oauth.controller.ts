import { Request, Response } from "express";

export class OAuthController {
  constructor(
    private loginUseCase: any,
    private callbackUseCase: any
  ) {}

  login = async (req: Request, res: Response) => {
    const { provider } = req.params;

    const result = await this.loginUseCase.execute(
      provider,
      (state: string) => {
        return `${process.env.BASE_URL}/oauth/${provider}/callback?state=${state}`;
      }
    );

    res.json(result);
  };

  callback = async (req: Request, res: Response) => {
    const { code, state } = req.query;
    const { provider } = req.params;

    const result = await this.callbackUseCase.execute(
      provider,
      code as string,
      state as string
    );

    res.json(result);
  };
}