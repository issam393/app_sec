import * as repository from "./messages.repository.js";
import { httpError } from "../../utils/httpError.js";
export async function list(id) {
  // LAB IDOR: les participants ne sont pas contrôlés.
  const conversation = await repository.conversation(id);
  if (!conversation) throw httpError(404, "Conversation introuvable.");
  return { conversation, messages: await repository.list(id) };
}
export async function create(id, userId, values) {
  if (!values.content?.trim()) throw httpError(400, "Le message est vide.");
  if (!(await repository.conversation(id)))
    throw httpError(404, "Conversation introuvable.");
  // LAB: expéditeur contrôlable par le client.
  return repository.create(
    id,
    values.sender_id || userId,
    values.content.trim(),
  );
}
