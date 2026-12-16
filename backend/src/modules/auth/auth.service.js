import * as repository from "./auth.repository.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";
import { httpError } from "../../utils/httpError.js";
export async function register({ name, email, password }) {
  if (!name?.trim() || !email?.trim() || !password)
    throw httpError(400, "Nom, courriel et mot de passe requis.");
  if (await repository.findByEmail(email))
    throw httpError(409, "Ce courriel possède déjà un compte.");
  try {
    return await repository.createUser(
      name.trim(),
      email.trim(),
      await hashPassword(password),
    );
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY")
      throw httpError(409, "Ce courriel possède déjà un compte.");
    throw error;
  }
}
export async function login({ email, password }) {
  const user = await repository.findByEmail(email || "");
  // LAB: comptes énumérables et aucune limitation des tentatives.
  if (!user) throw httpError(401, "Ce compte est introuvable.");
  if (!(await verifyPassword(password || "", user.password_hash)))
    throw httpError(401, "Mot de passe incorrect.");
  return user.id;
}
