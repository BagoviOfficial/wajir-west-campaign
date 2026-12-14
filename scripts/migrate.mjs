import "dotenv/config";
import { readFile } from "node:fs/promises";
import pg from "pg";
const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1, ssl: process.env.DATABASE_URL.includes("neon.tech") ? { rejectUnauthorized: false } : undefined });
try {
  const migration = await readFile(new URL("../drizzle/0001_cms.sql", import.meta.url), "utf8");
  await pool.query(migration);
  process.stdout.write("CMS database migration completed.\n");
} finally { await pool.end(); }
