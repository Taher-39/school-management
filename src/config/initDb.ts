// src/config/initDb.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Run once at startup to create the schools table if it doesn't exist.
// This avoids needing to manually run SQL in MySQL Workbench every time.
// ─────────────────────────────────────────────────────────────────────────────

import pool from "./database";

const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS schools (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(255)   NOT NULL,
    address    VARCHAR(500)   NOT NULL,
    latitude   FLOAT          NOT NULL,
    longitude  FLOAT          NOT NULL,
    created_at TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
  )
`;

export const initDatabase = async (): Promise<void> => {
  try {
    const connection = await pool.getConnection();
    await connection.execute(CREATE_TABLE_SQL);
    connection.release(); // Always release back to pool!
    console.log("✅ Database initialized — schools table ready.");
  } catch (error) {
    console.error("❌ Database initialization failed:", error);
    process.exit(1); // Stop the server if DB is broken
  }
};
