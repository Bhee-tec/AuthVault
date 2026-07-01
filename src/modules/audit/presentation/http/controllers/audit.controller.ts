import { Request, Response } from "express";
import { LogEventUseCase } from "../../../application/use-cases/log-event.use-case.js";
import { GetLogsUseCase } from "../../../application/use-cases/get-logs.use-case.js";
import { ExportLogsUseCase } from "../../../application/use-cases/export-logs.use-case.js";

export class AuditController {
  constructor(
    private readonly logEvent: LogEventUseCase,
    private readonly getLogs: GetLogsUseCase,
    private readonly exportLogs: ExportLogsUseCase
  ) {}

  async create(req: Request, res: Response) {
    const log = await this.logEvent.execute({
      userId: req.body.userId,
      action: req.body.action,
      resource: req.body.resource,
      metadata: req.body.metadata,
      ipAddress: req.ip ?? "0.0.0.0",
      userAgent: req.headers["user-agent"] || "",
    });

    res.status(201).json(log);
  }

  async get(req: Request, res: Response) {
    const logs = await this.getLogs.execute({
      userId: req.query.userId as string,
      limit: Number(req.query.limit),
      offset: Number(req.query.offset),
    });

    res.json(logs);
  }

  async export(req: Request, res: Response) {
    const data = await this.exportLogs.execute();
    res.json(data);
  }
}