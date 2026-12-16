import * as service from "./auth.service.js";
import { findUser } from "../users/users.repository.js";
export async function register(req, res) {
  req.session.userId = await service.register(req.body);
  res.status(201).json(await findUser(req.session.userId));
}
export async function login(req, res) {
  req.session.userId = await service.login(req.body);
  res.json(await findUser(req.session.userId));
}
export async function me(req, res) {
  const user = await findUser(req.session.userId);
  if (!user) return res.status(401).json({ message: "Session expirée." });
  res.json(user);
}
export function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) return next(error);
    res
      .clearCookie("projecthub.sid")
      .json({ message: "Déconnexion effectuée." });
  });
}
