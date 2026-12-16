import * as repository from "./users.repository.js";
import * as service from "./users.service.js";
export async function directory(req, res) {
  res.json(await repository.directory());
}
export async function update(req, res) {
  res.json(await service.update(req.session.userId, req.body));
}
// LAB: mutation via GET, exploitable par navigation avec SameSite=Lax.
export async function legacyUpdate(req, res) {
  if (typeof req.query.name !== "string" || !req.query.name.trim())
    return res.status(400).json({ message: "Le nom est requis." });
  res.json(await service.update(req.session.userId, { name: req.query.name }));
}
