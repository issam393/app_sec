import * as repository from "./conversations.repository.js";
import * as service from "./conversations.service.js";
export async function list(req, res) {
  res.json(await repository.list(req.session.userId));
}
export async function create(req, res) {
  res.status(201).json(await service.create(req.session.userId, req.body));
}
