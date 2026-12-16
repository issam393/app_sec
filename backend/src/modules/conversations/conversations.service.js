import * as repository from "./conversations.repository.js";
import { httpError } from "../../utils/httpError.js";
export function create(userId, values) {
  const ids = [
    ...new Set([userId, ...(values.participant_ids || []).map(Number)]),
  ];
  if (
    !values.title?.trim() ||
    ids.length < 2 ||
    ids.some((id) => !Number.isInteger(id) || id < 1)
  )
    throw httpError(400, "Titre et au moins un autre participant requis.");
  return repository.create(values.title.trim(), ids);
}
