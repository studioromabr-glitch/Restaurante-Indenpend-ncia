import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { promisify } from "node:util";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { atomicWrite } from "./store.mjs";

const scrypt = promisify(scryptCallback);
export async function passwordHash(password) {
  if (
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 256
  )
    throw new Error("A senha deve ter entre 12 e 256 caracteres.");
  const salt = randomBytes(16).toString("hex");
  const hash = await scrypt(password, salt, 64);
  return { salt, hash: hash.toString("hex") };
}
export async function generateLocalAccess(dataDir, origin) {
  await mkdir(dataDir, { recursive: true });
  const password = randomBytes(18).toString("base64url");
  await atomicWrite(
    path.join(dataDir, "admin-password.json"),
    await passwordHash(password),
  );
  await writeFile(
    path.join(dataDir, "ACESSO-PAINEL.local.txt"),
    `Restaurante Independência — acesso ao painel\n\nEndereço: ${origin}/admin\nSenha: ${password}\n\nEsta senha é privada. Não a publique nem a envie para o GitHub.\nPara gerar outra: npm run acesso:gerar e reinicie o servidor.\n`,
    { mode: 0o600 },
  );
}
export async function loadPassword(dataDir, password, production, origin) {
  if (password) return passwordHash(password);
  const file = path.join(dataDir, "admin-password.json");
  let stored;
  try {
    stored = JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    if (production)
      throw new Error("Configure ADMIN_PASSWORD antes de iniciar em produção.");
    await generateLocalAccess(dataDir, origin);
    stored = JSON.parse(await readFile(file, "utf8"));
  }
  if (
    !/^[a-f0-9]{32}$/.test(stored.salt) ||
    !/^[a-f0-9]{128}$/.test(stored.hash)
  )
    throw new Error("Arquivo de acesso inválido. Gere outra senha.");
  return stored;
}
export async function verifyPassword(password, stored) {
  if (typeof password !== "string" || password.length > 256) return false;
  const actual = await scrypt(password, stored.salt, 64);
  return timingSafeEqual(actual, Buffer.from(stored.hash, "hex"));
}
export function createSessions() {
  const sessions = new Map();
  const digest = (token) => createHash("sha256").update(token).digest("hex");
  const cookieToken = (req) =>
    req.headers.cookie
      ?.split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("ri_session="))
      ?.slice(11);
  function get(req) {
    const token = cookieToken(req);
    if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
    const key = digest(token);
    const session = sessions.get(key);
    if (!session || session.expiresAt <= Date.now()) {
      sessions.delete(key);
      return null;
    }
    return session;
  }
  function remove(req) {
    const token = cookieToken(req);
    if (token) sessions.delete(digest(token));
  }
  return {
    get,
    remove,
    create(req) {
      remove(req);
      for (const [key, session] of sessions)
        if (session.expiresAt < Date.now()) sessions.delete(key);
      if (sessions.size > 200) sessions.delete(sessions.keys().next().value);
      const token = randomBytes(32).toString("hex");
      const session = {
        csrf: randomBytes(32).toString("hex"),
        expiresAt: Date.now() + 8 * 60 * 60 * 1000,
      };
      sessions.set(digest(token), session);
      return { token, session };
    },
  };
}
