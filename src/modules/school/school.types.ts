// src/modules/school/school.types.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: TypeScript interfaces (type contracts) for the school module.
// Interfaces define the "shape" of objects — TypeScript will catch errors
// at compile time if you use the wrong field names or wrong data types.
// ─────────────────────────────────────────────────────────────────────────────

// Shape of a row returned from the database
export interface School {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  created_at?: Date;
}

// Shape of the POST /addSchool request body
export interface AddSchoolBody {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

// School with extra "distance" field added by listSchools
export interface SchoolWithDistance extends School {
  distance_km: number;
}
