import { Router } from "express";
import * as controller from "./messages.controller.js";
const router = Router();
router.get("/:id/messages", controller.list);
router.post("/:id/messages", controller.create);
export default router;
