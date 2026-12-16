import { app } from "./app.js";
import { env } from "./config/environment.js";
import { pool } from "./config/database.js";
try {
  await pool.query("SELECT 1 FROM users LIMIT 1");
  const server = app.listen(env.port, env.host, () => {
    console.log(`ProjectHub disponible sur http://${env.host}:${env.port}`);
    console.log(
      "Laboratoire volontairement vulnérable. Données fictives et réseau privé.",
    );
  });
  function shutdown() {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  }
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
} catch (error) {
  console.error(
    `MySQL indisponible : ${error.message}. Vérifiez backend/.env puis lancez npm run db:setup.`,
  );
  await pool.end();
  process.exitCode = 1;
}
