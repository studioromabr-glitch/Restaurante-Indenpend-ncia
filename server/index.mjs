import path from "node:path";
import { createApp } from "./app.mjs";

const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";
const app = await createApp({
  dataDir: path.resolve(process.env.DATA_DIR || "data"),
  adminPassword: process.env.ADMIN_PASSWORD,
  production: process.env.NODE_ENV === "production",
  publicOrigin: process.env.PUBLIC_ORIGIN || "",
  trustProxy: process.env.TRUST_PROXY === "1",
  dev: process.argv.includes("--dev"),
  port,
});
const server = app.listen(port, host, () => {
  console.log(`Restaurante Independência: http://${host}:${port}`);
  console.log(
    "Painel: /admin. Acesso local inicial: data/ACESSO-PAINEL.local.txt (ou ADMIN_PASSWORD configurada).",
  );
});
async function stop() {
  await app.locals.closeVite?.();
  server.close(() => process.exit(0));
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
