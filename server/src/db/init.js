import pool from "./pool.js";
import { readFile } from "node:fs/promises";

try {
  const sqlUrl = new URL("./schema.sql", import.meta.url);
  const sql = await readFile(sqlUrl, "utf8");
  await pool.query(sql);
  console.log("Schema applied successfully.");
} catch (error) {
  console.error("Applying schema failed: ", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
