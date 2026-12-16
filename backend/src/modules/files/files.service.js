import { unlink } from "node:fs/promises";
import * as repository from "./files.repository.js";
import { httpError } from "../../utils/httpError.js";
export async function create(userId, projectId, file) {
  if (!file) throw httpError(400, "Choisissez un fichier.");
  try {
    if (!projectId) throw httpError(400, "Le projet est requis.");
    return await repository.create(userId, projectId, file);
  } catch (error) {
    await unlink(file.path).catch(() => {});
    throw error;
  }
}
