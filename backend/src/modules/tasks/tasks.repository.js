import { query } from "../../config/database.js";
export function list(projectId) {
  return query(
    "SELECT t.*,u.name AS assignee_name FROM tasks t LEFT JOIN users u ON u.id=t.assignee_id WHERE t.project_id=? ORDER BY t.id",
    [projectId],
  );
}
export async function create(values) {
  const result = await query(
    "INSERT INTO tasks (project_id,title,assignee_id) VALUES (?,?,?)",
    [values.project_id, values.title, values.assignee_id || null],
  );
  return (await query("SELECT * FROM tasks WHERE id=?", [result.insertId]))[0];
}
export async function update(id, status) {
  const result = await query("UPDATE tasks SET status=? WHERE id=?", [
    status,
    id,
  ]);
  return result.affectedRows;
}
