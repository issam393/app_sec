import express from "express";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { uploadDirectory, frontendDirectory } from "./config/paths.js";
import { sessionMiddleware } from "./config/session.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import router from "./routes/index.js";
mkdirSync(uploadDirectory, { recursive: true });
export const app = express();
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () =>
    console.log(
      `${req.method} ${req.path} ${res.statusCode} ${Date.now() - start}ms`,
    ),
  );
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(sessionMiddleware);
// LAB: fichiers servis sans contrôle d'accès, y compris les documents HTML.
app.use("/uploads", express.static(uploadDirectory));
app.use("/api", router);
app.use("/api", (req, res) =>
  res.status(404).json({ message: "Endpoint introuvable." }),
);
if (existsSync(frontendDirectory)) {
  app.use(express.static(frontendDirectory));
  app.get("/{*path}", (req, res) =>
    res.sendFile(path.join(frontendDirectory, "index.html")),
  );
}
app.use(errorHandler);
