import * as repository from "./admin.repository.js";
import * as service from "./admin.service.js";
import { directory } from "../users/users.repository.js";
export async function overview(req, res) {
  res.json(await repository.stats());
}
export async function users(req, res) {
  res.json(await directory());
}
export async function projects(req, res) {
  res.json(await repository.projects());
}
export async function updateRole(req, res) {
  res.json(await service.updateRole(req.params.id, req.body.role));
}
