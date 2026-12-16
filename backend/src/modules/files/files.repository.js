import { query } from "../../config/database.js";
export function list(projectId) {
  return query("SELECT * FROM files WHERE project_id=? ORDER BY id DESC", [
    projectId,
  ]);
}
export async function create(userId, projectId, file) {
  const result = await query(
    "INSERT INTO files (project_id,owner_id,original_name,stored_name,size,mime_type) VALUES (?,?,?,?,?,?)",
    [
      projectId,
      userId,
      file.originalname,
      file.filename,
      file.size,
      file.mimetype,
    ],
  );
  return (await query("SELECT * FROM files WHERE id=?", [result.insertId]))[0];
}
