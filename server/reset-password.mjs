import path from "node:path";
import { generateLocalAccess } from "./auth.mjs";

const dataDir = path.resolve(process.env.DATA_DIR || "data");
await generateLocalAccess(
  dataDir,
  process.env.PUBLIC_ORIGIN || `http://127.0.0.1:${process.env.PORT || 4173}`,
);
console.log(
  `Nova senha privada salva em ${path.join(dataDir, "ACESSO-PAINEL.local.txt")}. Reinicie o servidor para aplicá-la. ADMIN_PASSWORD, se configurada, tem prioridade.`,
);
