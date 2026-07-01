import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";

export function userRoutes(controller: UserController) {
  const router = Router();

  router.post("/", (req, res) => {
    console.log("✅ POST  /users reached");
    return controller.create(req, res);
  });
  router.get("/:id", (req, res) => controller.getById(req, res));
  router.put("/:id", (req, res) => controller.update(req, res));

  router.post("/assign-role", (req, res) =>
    controller.assignRole(req, res)
  );

  return router;
}