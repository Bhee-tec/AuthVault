import { UserPrismaRepository } from "./infratructure/repositories/user.prisma.repository.js";
import { UserEventEmitter } from "./infratructure/events/user.event-emitter.js";

import { CreateUserUseCase } from "./application/use-cases/create-user.use-case.js";
import { GetUserUseCase } from "./application/use-cases/get-user.use-case.js";
import { UpdateUserUseCase } from "./application/use-cases/update-user.use-case.js";
import { AssignUserRoleUseCase } from "./application/use-cases/assign-user-role.use-case.js";

import { UserController } from "./presentation/http/controllers/user.controller.js";
import { userRoutes } from "./presentation/http/routes/user.routes.js";

export function createUserModule(prisma: any) {
  // =========================
  // INFRASTRUCTURE LAYER
  // =========================
  const eventEmitter = new UserEventEmitter();
  const userRepository = new UserPrismaRepository(prisma);

  // =========================
  // APPLICATION LAYER
  // =========================
  const createUser = new CreateUserUseCase(userRepository, eventEmitter);
  const getUser = new GetUserUseCase(userRepository);
  const updateUser = new UpdateUserUseCase(userRepository, eventEmitter);
  const assignRole = new AssignUserRoleUseCase(userRepository, eventEmitter);

  // =========================
  // PRESENTATION LAYER
  // =========================
  const controller = new UserController(
    createUser,
    getUser,
    updateUser,
    assignRole
  );

  const routes = userRoutes(controller);

  // =========================
  // EVENT EXPORT (for AuthVault)
  // =========================
  return {
    routes,
    events: eventEmitter,

    // optional internal access (for debugging/admin tools)
    useCases: {
      createUser,
      getUser,
      updateUser,
      assignRole,
    },
  };
}