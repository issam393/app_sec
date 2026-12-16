import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
dotenv.config({
  path: fileURLToPath(new URL("../../.env", import.meta.url)),
  quiet: true,
});
export const env = {
  host: process.env.HOST || "127.0.0.1",
  port: Number(process.env.PORT || 3000),
  database: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "projecthub_lab",
    charset: "utf8mb4",
  },
  sessionSecret: process.env.SESSION_SECRET || "projecthub-local-lab-session",
};
