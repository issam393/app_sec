import { Router } from "express";
import * as controller from "./admin.controller.js";
const router = Router();
// LAB: requireLogin est appliqué, le rôle administrateur ne l'est pas.
router.get("/stats", controller.overview);
router.get("/users", controller.users);
router.get("/projects", controller.projects);
router.patch("/users/:id", controller.updateRole);
export default router;
