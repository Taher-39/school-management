// src/modules/school/school.controller.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Business logic layer — sits between Routes and Model.
// Controller receives the HTTP request, validates it, calls the model,
// applies any logic (like sorting by distance), then sends the response.
//
// Flow: Request → Route → Controller → Model → Database
//                                   ← Model ← Database
//       Response ← Route ← Controller
// ─────────────────────────────────────────────────────────────────────────────

import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { createSchool, getAllSchools } from "./school.model";
import { haversineDistance } from "../../utils/distance";
import { sendSuccess, sendError } from "../../utils/response";
import { SchoolWithDistance } from "./school.types";

// ─── POST /addSchool ──────────────────────────────────────────────────────────
export const addSchool = async (req: Request, res: Response): Promise<void> => {
  // Check if express-validator found any validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    sendError(res, "Validation failed", errors.array(), 422);
    return;
  }

  try {
    const { name, address, latitude, longitude } = req.body;

    // Call model to insert into DB
    const insertedId = await createSchool({ name, address, latitude, longitude });

    sendSuccess(
      res,
      "School added successfully",
      { id: insertedId, name, address, latitude, longitude },
      201 // HTTP 201 = Created
    );
  } catch (error) {
    console.error("addSchool error:", error);
    sendError(res, "Internal server error", null, 500);
  }
};

// ─── GET /listSchools ─────────────────────────────────────────────────────────
export const listSchools = async (req: Request, res: Response): Promise<void> => {
  // Validate query params
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    sendError(res, "Validation failed", errors.array(), 422);
    return;
  }

  try {
    // Query params come in as strings → convert to numbers
    const userLat = parseFloat(req.query.latitude as string);
    const userLon = parseFloat(req.query.longitude as string);

    // Get all schools from DB
    const schools = await getAllSchools();

    // Calculate distance from user to each school, then sort ascending (nearest first)
    const schoolsWithDistance: SchoolWithDistance[] = schools
      .map((school) => ({
        ...school,
        distance_km: parseFloat(
          haversineDistance(userLat, userLon, school.latitude, school.longitude).toFixed(2)
        ),
      }))
      .sort((a, b) => a.distance_km - b.distance_km); // ascending sort

    sendSuccess(res, "Schools fetched successfully", {
      user_location: { latitude: userLat, longitude: userLon },
      total: schoolsWithDistance.length,
      schools: schoolsWithDistance,
    });
  } catch (error) {
    console.error("listSchools error:", error);
    sendError(res, "Internal server error", null, 500);
  }
};

