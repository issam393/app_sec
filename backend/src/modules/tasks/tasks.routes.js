import { Router } from "express";
import * as controller from "./tasks.controller.js";
const router = Router();
router.post("/", controller.create);
router.patch("/:id", controller.update);
export default router;
