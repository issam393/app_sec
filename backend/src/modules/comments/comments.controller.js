import * as service from "./comments.service.js";
export async function create(req, res) {
  res.status(201).json(await service.create(req.session.userId, req.body));
}
