import mysql from "mysql2/promise";
import { readFile, readdir, unlink } from "node:fs/promises";
import path from "node:path";
import { uploadDirectory } from "../src/config/paths.js";
import { env } from "../src/config/environment.js";
import { seed } from "./seed.js";
const { database, ...options } = env.database;
if (!/^projecthub_lab(?:_[a-z0-9_]+)?$/.test(database)) {
  throw new Error(
    "Utilisez une base dédiée nommée projecthub_lab ou projecthub_lab_<suffixe>.",
  );
}
const connection = await mysql.createConnection({
  ...options,
  multipleStatements: true,
});
try {
  if (process.argv.includes("--reset")) {
    if (!process.argv.includes("--confirm-reset"))
      throw new Error(
        "Ajoutez --confirm-reset pour effacer les données du laboratoire.",
      );
    await connection.query(`DROP DATABASE IF EXISTS \`${database}\``);
  }
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await connection.query(`USE \`${database}\``);
  await connection.query(
    await readFile(new URL("./schema.sql", import.meta.url), "utf8"),
  );
  await seed(connection);
  if (process.argv.includes("--reset")) {
    for (const entry of await readdir(uploadDirectory, {
      withFileTypes: true,
    })) {
      if (entry.isFile() && entry.name !== ".gitkeep")
        await unlink(path.join(uploadDirectory, entry.name));
    }
  }
  console.log(
    `Base ${database} initialisée. Comptes de démonstration disponibles.`,
  );
} finally {
  await connection.end();
}
