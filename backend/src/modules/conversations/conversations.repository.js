import { pool, query } from "../../config/database.js";
export function list(userId) {
  return query(
    `SELECT c.*,
    (SELECT content FROM messages WHERE conversation_id=c.id ORDER BY id DESC LIMIT 1) AS last_message,
    (SELECT MAX(created_at) FROM messages WHERE conversation_id=c.id) AS last_message_at
    FROM conversations c JOIN conversation_members m ON m.conversation_id=c.id WHERE m.user_id=? ORDER BY COALESCE(last_message_at,c.created_at) DESC,c.id`,
    [userId],
  );
}
export async function create(title, userIds) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      "INSERT INTO conversations (title) VALUES (?)",
      [title],
    );
    for (const userId of userIds)
      await connection.execute(
        "INSERT INTO conversation_members VALUES (?,?)",
        [result.insertId, userId],
      );
    await connection.commit();
    return { id: result.insertId, title };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
