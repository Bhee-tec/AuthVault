import { Router } from "express";
import { RbacController } from "../controllers/rbac.controller.js";

import { RbacPrismaRepository } from "../../../infrastructure/repositories/rbac.prisma.repository.js";
import { CreateRoleUseCase } from "../../../application/use-cases/create-role.use-case.js";
import { AssignRoleUseCase } from "../../../application/use-cases/assign-role.use-case.js";

const router = Router();

const repo = new RbacPrismaRepository();

const createRoleUseCase = new CreateRoleUseCase(repo);
const assignRoleUseCase = new AssignRoleUseCase(repo);

const controller = new RbacController(
  createRoleUseCase,
  assignRoleUseCase,
);

router.post("/roles", controller.createRole);
router.post("/roles/assign", controller.assignRole);

export { router as rbacRoutes };