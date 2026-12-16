import mysql from "mysql2/promise";
import { env } from "./environment.js";
export const pool = mysql.createPool({ ...env.database, connectionLimit: 8 });
export async function query(sql, parameters = []) {
  const [rows] = await pool.query(sql, parameters);
  return rows;
}
