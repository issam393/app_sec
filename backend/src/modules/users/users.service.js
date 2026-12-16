import * as repository from "./users.repository.js";
import { httpError } from "../../utils/httpError.js";
export async function update(id, values) {
  const user = await repository.updateUser(id, values);
  if (!user) throw httpError(404, "Utilisateur introuvable.");
  return user;
}
