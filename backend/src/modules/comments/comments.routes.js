import { Router } from "express";
import * as controller from "./comments.controller.js";
const router = Router();
router.post("/", controller.create);
export default router;
