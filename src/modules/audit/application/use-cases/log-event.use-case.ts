import { AuditService } from "../../domain/services/audit.service.js";
import { CreateAuditDto } from "../dto/audit.dto.js";

export class LogEventUseCase {
  constructor(private readonly auditService: AuditService) {}

  async execute(dto: CreateAuditDto) {
    return this.auditService.log({
      ...dto,
      metadata: dto.metadata ?? {}, // ✅ FIX
    });
  }
}