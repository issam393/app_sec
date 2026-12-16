import { Router } from "express";
import { uploadFile } from "../../middlewares/uploadFile.js";
import * as controller from "./files.controller.js";
const router = Router();
router.post("/", uploadFile.single("file"), controller.create);
export default router;
