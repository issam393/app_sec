import { Router } from "express";
import * as controller from "./users.controller.js";
const router = Router();
router.get("/", controller.directory);
router.patch("/me", controller.update);
router.get("/me/legacy-update", controller.legacyUpdate);
export default router;
