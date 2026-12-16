import * as service from "./tasks.service.js";
export async function create(req, res) {
  res.status(201).json(await service.create(req.body));
}
export async function update(req, res) {
  await service.update(req.params.id, req.body.status);
  res.json({ message: "Tâche mise à jour." });
}
