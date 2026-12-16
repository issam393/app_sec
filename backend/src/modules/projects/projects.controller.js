import * as service from "./projects.service.js";
import { addMember } from "./projects.repository.js";
export async function list(req, res) {
  res.json(await service.list(req.session.userId, String(req.query.q || "")));
}
export async function details(req, res) {
  res.json(await service.details(req.params.id));
}
export async function create(req, res) {
  res.status(201).json(await service.create(req.session.userId, req.body));
}
export async function update(req, res) {
  res.json(await service.update(req.params.id, req.body));
}
export async function invite(req, res) {
  if (!(await addMember(req.params.id, req.body.email || "")))
    return res.status(404).json({ message: "Ce compte est introuvable." });
  res.status(201).json({ message: "Membre ajouté." });
}
