import { Request, Response, NextFunction } from "express";
type AuthRequest = Request & {
  user?: {
    id: string;
    role: string;
  };
};

export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Unauthorized - no user found",
    });
  }

  const allowedRoles = ["ADMIN", "SUPER_ADMIN"];

  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({
      message: "Forbidden - admin access required",
    });
  }

  next();
};