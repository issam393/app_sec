import { query } from "../../config/database.js";
export function list(projectId) {
  return query(
    "SELECT c.*,u.name AS author_name FROM comments c JOIN users u ON u.id=c.author_id WHERE c.project_id=? ORDER BY c.created_at,c.id",
    [projectId],
  );
}
export async function create(userId, values) {
  const result = await query(
    "INSERT INTO comments (project_id,author_id,content) VALUES (?,?,?)",
    [values.project_id, userId, values.content],
  );
  return { id: result.insertId };
}
