import * as repository from "./tasks.repository.js";
import { httpError } from "../../utils/httpError.js";
export async function create(values) {
  if (!values.title?.trim() || !values.project_id)
    throw httpError(400, "Titre et projet requis.");
  return repository.create({ ...values, title: values.title.trim() });
}
export async function update(id, status) {
  if (!["todo", "doing", "done"].includes(status))
    throw httpError(400, "Statut invalide.");
  if (!(await repository.update(id, status)))
    throw httpError(404, "Tâche introuvable.");
}
