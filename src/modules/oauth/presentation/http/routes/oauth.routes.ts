import { Router } from "express";
import { OAuthController } from "../controllers/oauth.controller.js";

const router = Router();

// NOTE: DI normally injected from container
const controller = new OAuthController(null as any, null as any);

router.get("/:provider/login", controller.login);
router.get("/:provider/callback", controller.callback);

export { router as oauthRoutes };