// src/middleware/errorHandler.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Global error handler — catches any unhandled errors thrown in
// route handlers or middleware and returns a clean JSON error response.
//
// Express recognizes a middleware as an error handler when it has
// EXACTLY 4 parameters: (err, req, res, next)
// ─────────────────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction   // Must include even if unused (Express requires 4 params)
): void => {
  console.error("Unhandled Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Something went wrong on the server",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
    // Only expose error details in development — never in production!
  });
};

// ─── 404 handler for unknown routes ──────────────────────────────────────────
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
  });
};
