import { Request, Response, NextFunction } from "express";
import { JwtService } from "../../../infratructure/jwt/jwt.service.js";

const jwtService = new JwtService();

export interface AuthRequest extends Request {
  user?: { userId: string; sessionId?: string };
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = header.split(" ")[1];

    const decoded = jwtService.verifyAccessToken(token);

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}