import { query } from "../../config/database.js";
export async function conversation(id) {
  return (await query("SELECT * FROM conversations WHERE id=?", [id]))[0];
}
export function list(id) {
  return query(
    "SELECT m.*,u.name AS sender_name FROM messages m JOIN users u ON u.id=m.sender_id WHERE m.conversation_id=? ORDER BY m.created_at,m.id",
    [id],
  );
}
export async function create(conversationId, senderId, content) {
  const result = await query(
    "INSERT INTO messages (conversation_id,sender_id,content) VALUES (?,?,?)",
    [conversationId, senderId, content],
  );
  return (
    await query(
      "SELECT m.*,u.name AS sender_name FROM messages m JOIN users u ON u.id=m.sender_id WHERE m.id=?",
      [result.insertId],
    )
  )[0];
}
