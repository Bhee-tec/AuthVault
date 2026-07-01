import dotenv from "dotenv";

dotenv.config();

import http from "http";
import { createApp } from "./app.js";

const PORT = Number(process.env.PORT) || 5000;

async function bootstrap() {
  try {
    const app = createApp();

    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`
==================================================
🚀 AuthVault Started
==================================================
Environment : ${process.env.NODE_ENV || "development"}
Port        : ${PORT}
Health      : /health
API         : /api/v1
==================================================
      `);
    });

    process.on("SIGINT", () => {
      console.log("Gracefully shutting down...");
      server.close(() => process.exit(0));
    });

    process.on("SIGTERM", () => {
      console.log("Gracefully shutting down...");
      server.close(() => process.exit(0));
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

bootstrap();