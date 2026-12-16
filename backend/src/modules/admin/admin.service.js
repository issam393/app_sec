import { updateUser } from "../users/users.repository.js";
import { httpError } from "../../utils/httpError.js";
export async function updateRole(id, role) {
  if (!["user", "admin"].includes(role)) throw httpError(400, "Rôle invalide.");
  const user = await updateUser(id, { role });
  if (!user) throw httpError(404, "Utilisateur introuvable.");
  return user;
}
