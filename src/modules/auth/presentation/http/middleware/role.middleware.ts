import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware.js";

export function roleMiddleware(roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const userRole = (req as any).userRole;

    if (!roles.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
}