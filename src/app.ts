// src/app.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Configure and export the Express application.
// Separated from server.ts so the app can be tested independently
// without actually starting an HTTP server.
// ─────────────────────────────────────────────────────────────────────────────

import express, { Application, Request, Response } from "express";
import cors from "cors";
import schoolRoutes from "./modules/school/school.routes";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

const app: Application = express();

// ─── GLOBAL MIDDLEWARE ────────────────────────────────────────────────────────

// Parse incoming JSON request bodies (needed for POST /addSchool)
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// CORS: Allow requests from any origin (frontend apps, Postman, etc.)
// In production, restrict this to your actual frontend domain:
// app.use(cors({ origin: "https://yourfrontend.com" }))
app.use(cors());

// ─── HEALTH CHECK ROUTE ───────────────────────────────────────────────────────
// Simple endpoint to verify the server is alive
app.get("/", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "School Management API is running 🎓",
    version: "1.0.0",
    endpoints: {
      addSchool: "POST /addSchool",
      listSchools: "GET /listSchools?latitude=&longitude=",
    },
  });
});

// ─── FEATURE ROUTES ───────────────────────────────────────────────────────────
// Mount all school routes (addSchool, listSchools) directly at root "/"
app.use("/", schoolRoutes);

// ─── ERROR HANDLING (must be last) ───────────────────────────────────────────
app.use(notFoundHandler);    // Catches unknown routes (404)
app.use(errorHandler);       // Catches unhandled errors (500)

export default app;
