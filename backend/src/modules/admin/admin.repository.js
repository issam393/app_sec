import { query } from "../../config/database.js";
export async function stats() {
  return (
    await query(`SELECT (SELECT COUNT(*) FROM users) AS users,
    (SELECT COUNT(*) FROM projects) AS projects,
    (SELECT COUNT(*) FROM messages) AS messages,
    (SELECT COUNT(*) FROM files) AS files`)
  )[0];
}
export function projects() {
  return query(
    "SELECT p.*,u.name AS owner_name FROM projects p JOIN users u ON u.id=p.owner_id ORDER BY p.id",
  );
}
