import * as repository from "./comments.repository.js";
import { httpError } from "../../utils/httpError.js";
export function create(userId, values) {
  if (!values.content?.trim() || !values.project_id)
    throw httpError(400, "Commentaire et projet requis.");
  return repository.create(userId, values);
}
