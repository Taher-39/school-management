// src/utils/response.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Standardize all API responses so every endpoint returns the same
// JSON shape. Consistent response format = easier frontend integration & debugging.
//
// SUCCESS shape:  { success: true,  message: "...", data: {...} }
// ERROR shape:    { success: false, message: "...", errors: [...] }
// ─────────────────────────────────────────────────────────────────────────────

import { Response } from "express";

export const sendSuccess = (
  res: Response,
  message: string,
  data: unknown = null,
  statusCode: number = 200
): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  message: string,
  errors: unknown = null,
  statusCode: number = 400
): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};
