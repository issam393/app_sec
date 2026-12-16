import { Router } from "express";
import * as controller from "./projects.controller.js";
const router = Router();
router.get("/", controller.list);
router.post("/", controller.create);
router.get("/:id", controller.details);
router.patch("/:id", controller.update);
router.post("/:id/members", controller.invite);
export default router;
