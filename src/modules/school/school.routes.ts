// src/modules/school/school.routes.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Define URL endpoints for the school module.
// Route = URL + HTTP Method → Validation Middleware → Controller function
//
// Express Router lets us group related routes together as a "mini-app"
// which is then mounted in server.ts under a prefix (e.g., "/")
// ─────────────────────────────────────────────────────────────────────────────

import { Router } from "express";
import { addSchool, listSchools } from "./school.controller";
import { addSchoolValidation, listSchoolsValidation } from "./school.validation";

const router = Router();

// POST /addSchool
// Flow: Request body → validation → addSchool controller
router.post("/addSchool", addSchoolValidation, addSchool);

// GET /listSchools?latitude=23.8103&longitude=90.4125
// Flow: Query params → validation → listSchools controller
router.get("/listSchools", listSchoolsValidation, listSchools);

export default router;
