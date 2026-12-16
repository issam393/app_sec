import { pool, query } from "../../config/database.js";
const fields = `p.*, u.name AS owner_name,
 (SELECT COUNT(*) FROM tasks t WHERE t.project_id=p.id) AS task_count,
 (SELECT COUNT(*) FROM tasks t WHERE t.project_id=p.id AND t.status='done') AS done_count`;
export function list(userId, search) {
  // LAB SQLi: concaténation volontaire de la recherche. userId provient de la session.
  return query(
    `SELECT ${fields} FROM projects p JOIN users u ON u.id=p.owner_id
    WHERE EXISTS (SELECT 1 FROM project_members m WHERE m.project_id=p.id AND m.user_id=?)
    AND p.title LIKE '%${search}%' ORDER BY p.created_at DESC, p.id`,
    [userId],
  );
}
export async function find(id) {
  return (
    await query(
      `SELECT ${fields} FROM projects p JOIN users u ON u.id=p.owner_id WHERE p.id=?`,
      [id],
    )
  )[0];
}
export function members(projectId) {
  return query(
    "SELECT u.id,u.name,u.email FROM users u JOIN project_members m ON m.user_id=u.id WHERE m.project_id=?",
    [projectId],
  );
}
export async function create(userId, values) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      "INSERT INTO projects (title,description,category,color,due_date,owner_id) VALUES (?,?,?,?,?,?)",
      [
        values.title,
        values.description || "",
        values.category || "Produit",
        values.color || "mint",
        values.due_date || null,
        userId,
      ],
    );
    await connection.execute("INSERT INTO project_members VALUES (?,?)", [
      result.insertId,
      userId,
    ]);
    await connection.commit();
    return result.insertId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
export async function update(id, values) {
  const current = await find(id);
  if (!current) return null;
  await query("UPDATE projects SET title=?,description=?,status=? WHERE id=?", [
    values.title ?? current.title,
    values.description ?? current.description,
    values.status ?? current.status,
    id,
  ]);
  return find(id);
}
export async function addMember(projectId, email) {
  const users = await query("SELECT id FROM users WHERE email=?", [email]);
  if (!users.length) return false;
  await query("INSERT IGNORE INTO project_members VALUES (?,?)", [
    projectId,
    users[0].id,
  ]);
  return true;
}
