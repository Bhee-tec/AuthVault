import { Request, Response } from "express";

export class NotificationController {
  constructor(
    private email: any,
    private sms: any,
    private push: any
  ) {}

  async send(req: Request, res: Response) {
    const { type, ...data } = req.body;

    if (type === "EMAIL") return res.json(await this.email.execute(data));
    if (type === "SMS") return res.json(await this.sms.execute(data));
    if (type === "PUSH") return res.json(await this.push.execute(data));

    return res.status(400).json({ error: "Invalid type" });
  }
}