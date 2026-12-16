import * as service from "./messages.service.js";
export async function list(req, res) {
  res.json(await service.list(req.params.id));
}
export async function create(req, res) {
  res
    .status(201)
    .json(await service.create(req.params.id, req.session.userId, req.body));
}
