import { Request, Response } from "express";

import { CreateUserUseCase } from "../../../application/use-cases/create-user.use-case.js";
import { GetUserUseCase } from "../../../application/use-cases/get-user.use-case.js";
import { UpdateUserUseCase } from "../../../application/use-cases/update-user.use-case.js";
import { AssignUserRoleUseCase } from "../../../application/use-cases/assign-user-role.use-case.js";

import { UserMapper } from "../../../application/mappers/user.mapper.js";

type UserParams = {
  id: string;
};

export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly assignUserRoleUseCase: AssignUserRoleUseCase,
  ) {}

  async create(req: Request, res: Response) {
    console.log("Controller reached");
    try {
      const user = await this.createUserUseCase.execute(req.body);

      return res.status(201).json(
        UserMapper.toDTO(user),
      );
    } catch (error: any) {
      return res.status(400).json({
        message: error.message,
      });
    }
  }

  async getById(req: Request<UserParams>, res: Response) {
    try {
      const user = await this.getUserUseCase.execute(
        req.params.id,
      );

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      return res.status(200).json(
        UserMapper.toDTO(user),
      );
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  async update(req: Request<UserParams>, res: Response) {
    try {
      const user = await this.getUserUseCase.execute(
        req.params.id,
      );

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const updatedUser =
        await this.updateUserUseCase.execute(
          user,
          req.body,
        );

      return res.status(200).json(
        UserMapper.toDTO(updatedUser),
      );
    } catch (error: any) {
      return res.status(400).json({
        message: error.message,
      });
    }
  }

  async assignRole(req: Request, res: Response) {
    try {
      const { userId, role } = req.body;

      await this.assignUserRoleUseCase.execute(
        userId,
        role,
      );

      return res.status(200).json({
        success: true,
        message: "Role assigned successfully",
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}