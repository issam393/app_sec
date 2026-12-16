import { query } from "../../config/database.js";
export async function findByEmail(email) {
  const rows = await query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
}
export async function createUser(name, email, hash) {
  const result = await query(
    "INSERT INTO users (name,email,password_hash) VALUES (?,?,?)",
    [name, email, hash],
  );
  return result.insertId;
}
