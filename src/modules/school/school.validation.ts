// src/modules/school/school.validation.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Input validation rules using express-validator.
// Validation runs BEFORE the controller — bad data is rejected early.
// This protects the database from garbage data and prevents crashes.
// ─────────────────────────────────────────────────────────────────────────────

import { body, query } from "express-validator";

// ─── Validation rules for POST /addSchool ────────────────────────────────────
export const addSchoolValidation = [
  body("name")
    .trim()                          // Remove leading/trailing spaces
    .notEmpty()                      // Must not be empty
    .withMessage("School name is required")
    .isLength({ max: 255 })
    .withMessage("Name must be under 255 characters"),

  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required")
    .isLength({ max: 500 })
    .withMessage("Address must be under 500 characters"),

  body("latitude")
    .notEmpty()
    .withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 })  // Valid latitude range: -90 to +90
    .withMessage("Latitude must be a number between -90 and 90")
    .toFloat(),                      // Convert string → number

  body("longitude")
    .notEmpty()
    .withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 }) // Valid longitude range: -180 to +180
    .withMessage("Longitude must be a number between -180 and 180")
    .toFloat(),
];

// ─── Validation rules for GET /listSchools ───────────────────────────────────
export const listSchoolsValidation = [
  query("latitude")
    .notEmpty()
    .withMessage("latitude query parameter is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude must be between -90 and 90"),

  query("longitude")
    .notEmpty()
    .withMessage("longitude query parameter is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude must be between -180 and 180"),
];
