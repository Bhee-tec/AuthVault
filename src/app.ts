import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import { apiRoutes } from "./modules/api/index.js";

import { errorMiddleware } from "./shared/middleware/error.middleware.js";
import { notFoundMiddleware } from "./shared/middleware/not-found.middleware.js";

export const createApp = () => {
  const app = express();

  // Security
  app.use(helmet());

  app.use(
    cors({
      origin: true,
      credentials: true,
    }),
  );

  // Parsing
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // Performance
  app.use(compression());

  // Logging
  app.use(morgan("combined"));

  // Health Check
  app.get("/health", (_, res) => {
    res.status(200).json({
      success: true,
      status: "healthy",
      service: "AuthVault",
      timestamp: new Date().toISOString(),
    });
  });

  // Root
  app.get("/", (_, res) => {
    res.json({
      success: true,
      service: "AuthVault",
      version: "v1",
    });
  });

  // ===================================
  // API ROUTES
  // ===================================

  app.use("/api", apiRoutes);
  
  // ===================================
  // ERROR HANDLING
  // ===================================

  app.use(notFoundMiddleware);

  app.use(errorMiddleware);

  return app;
};