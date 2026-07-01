import { Request, Response, NextFunction } from "express";
import { JwtService } from "../../../infratructure/jwt/jwt.service.js";

const jwtService = new JwtService();

export interface AuthRequest extends Request {
  user?: any;
}

export function globalAuthGuard(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwtService.verifyAccessToken(token);

    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}