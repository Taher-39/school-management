// src/server.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Entry point of the application.
// 1. Initialize the database (create table if missing)
// 2. Start the HTTP server on the configured port
// ─────────────────────────────────────────────────────────────────────────────

import dotenv from "dotenv";
dotenv.config(); // Must be FIRST — loads .env before anything else

import app from "./app";
import { initDatabase } from "./config/initDb";

const PORT = Number(process.env.PORT) || 3000;

const startServer = async (): Promise<void> => {
  // Step 1: Ensure DB table exists before accepting requests
  await initDatabase();

  // Step 2: Start listening for HTTP requests
  app.listen(PORT, () => {
    console.log("─────────────────────────────────────────");
    console.log(`🎓 School Management API`);
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
    console.log("─────────────────────────────────────────");
    console.log(`POST http://localhost:${PORT}/addSchool`);
    console.log(`GET  http://localhost:${PORT}/listSchools?latitude=23.81&longitude=90.41`);
    console.log("─────────────────────────────────────────");
  });
};

// Start and catch any startup errors
startServer().catch((err) => {
  console.error("❌ Failed to start server:", err);
  process.exit(1);
});
