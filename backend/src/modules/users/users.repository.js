import { query } from "../../config/database.js";
export async function findUser(id) {
  return (
    await query(
      "SELECT id,name,email,role,bio,created_at FROM users WHERE id = ?",
      [id],
    )
  )[0];
}
export function directory() {
  return query("SELECT id,name,email,role FROM users ORDER BY name");
}
export async function updateUser(id, values) {
  const current = await findUser(id);
  if (!current) return null;
  // LAB: le rôle transmis par le client est accepté.
  await query("UPDATE users SET name=?,bio=?,role=? WHERE id=?", [
    values.name ?? current.name,
    values.bio ?? current.bio,
    values.role ?? current.role,
    id,
  ]);
  return findUser(id);
}
