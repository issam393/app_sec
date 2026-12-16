import multer from "multer";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { uploadDirectory } from "../config/paths.js";
// LAB: aucune liste de types autorisés. Le contenu est ensuite servi sur la même origine.
export const uploadFile = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (req, file, done) =>
      done(null, `${randomUUID()}${path.extname(file.originalname)}`),
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
});
