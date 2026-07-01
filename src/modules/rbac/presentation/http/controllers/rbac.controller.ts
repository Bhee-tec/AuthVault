import { CreateRoleUseCase } from "../../../application/use-cases/create-role.use-case.js";
import { AssignRoleUseCase } from "../../../application/use-cases/assign-role.use-case.js";

export class RbacController {
  constructor(
    private createRoleUseCase: CreateRoleUseCase,
    private assignRoleUseCase: AssignRoleUseCase
  ) {}

  createRole = async (req: any, res: any) => {
    const result = await this.createRoleUseCase.execute(req.body);

    return res.json({ success: true, data: result });
  };

  assignRole = async (req: any, res: any) => {
    const result = await this.assignRoleUseCase.execute(req.body);

    return res.json({ success: true, data: result });
  };
}