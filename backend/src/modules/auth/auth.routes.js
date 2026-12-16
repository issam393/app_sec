import { Router } from "express";
import * as controller from "./auth.controller.js";
import { requireLogin } from "../../middlewares/requireLogin.js";
const router = Router();
router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/me", requireLogin, controller.me);
router.post("/logout", controller.logout);
export default router;
