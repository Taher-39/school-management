// src/modules/school/school.model.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: All direct database interactions for schools.
// The "Model" layer only talks to the database — no business logic here.
// Controllers call the model; model calls MySQL.
//
// MODULE PATTERN: Model → Controller → Route → Server
// This separation makes code easier to test, debug, and maintain.
// ─────────────────────────────────────────────────────────────────────────────

import pool from "../../config/database";
import { AddSchoolBody, School } from "./school.types";
import { ResultSetHeader, RowDataPacket } from "mysql2";

// ─── INSERT a new school into the database ───────────────────────────────────
export const createSchool = async (data: AddSchoolBody): Promise<number> => {
  const sql = `
    INSERT INTO schools (name, address, latitude, longitude)
    VALUES (?, ?, ?, ?)
  `;

  // Parameterized query — the ? placeholders prevent SQL Injection attacks.
  // mysql2 safely escapes the values before sending to MySQL.
  const [result] = await pool.execute<ResultSetHeader>(sql, [
    data.name,
    data.address,
    data.latitude,
    data.longitude,
  ]);

  return result.insertId; // MySQL auto-generated ID of the new row
};

// ─── SELECT all schools from the database ────────────────────────────────────
export const getAllSchools = async (): Promise<School[]> => {
  const sql = `SELECT id, name, address, latitude, longitude FROM schools`;

  // RowDataPacket is the mysql2 type for SELECT results
  const [rows] = await pool.execute<RowDataPacket[]>(sql);

  return rows as School[];
};
