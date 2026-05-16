// src/config/database.ts
// ─────────────────────────────────────────────────────────────────────────────
// PURPOSE: Create and export a MySQL connection pool.
// A "pool" reuses connections instead of creating a new one for every request,
// which is faster and avoids exhausting MySQL's connection limit.
// ─────────────────────────────────────────────────────────────────────────────

import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config(); // Load .env file into process.env

// mysql2 pool configuration object
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "school_management",
  waitForConnections: true, // Queue requests when pool is full
  connectionLimit: 10,      // Max simultaneous connections
  queueLimit: 0,            // 0 = unlimited queue
});

export default pool;
