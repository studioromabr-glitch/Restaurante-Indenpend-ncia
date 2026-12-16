import express from "express";
import { rateLimit } from "express-rate-limit";
import path from "node:path";
import { timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
import { createStore, ApiError } from "./store.mjs";
import { createSessions, loadPassword, verifyPassword } from "./auth.mjs";
import { todayInBrazil, isMenuDate } from "../shared/menu.mjs";
import {
  publicPages,
  adminPage,
  missingPage,
  normalizePagePath,
} from "../shared/pages.mjs";
import { pageDocument } from "./page-document.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export async function createApp({
  dataDir = path.join(root, "data"),
  adminPassword,
  production = false,
  publicOrigin = "",
  trustProxy = false,
  now = () => new Date(),
  serveFrontend = true,
  frontendDir = path.join(root, "dist"),
  dev = false,
  port = 4173,
} = {}) {
  if (
    production &&
    (!publicOrigin.startsWith("https://") ||
      new URL(publicOrigin).origin !== publicOrigin)
  )
    throw new Error(
      "PUBLIC_ORIGIN deve ser a origem HTTPS do site, sem barra final.",
    );
  const origin = publicOrigin || `http://127.0.0.1:${port}`;
  const storedPassword = await loadPassword(
    dataDir,
    adminPassword,
    production,
    origin,
  );
  const store = await createStore(dataDir);
  const sessions = createSessions();
  const app = express();
  app.disable("x-powered-by");
  if (trustProxy) app.set("trust proxy", 1);
  app.use((req, res, next) => {
    res.set({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "same-origin",
    });
    if (!dev)
      res.set(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://www.google.com; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
      );
    if (production) res.set("Strict-Transport-Security", "max-age=31536000");
    if (req.path.startsWith("/admin") || req.path.startsWith("/api/admin"))
      res.set("X-Robots-Tag", "noindex, nofollow");
    next();
  });
  app.use("/api", (_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });
  app.use("/api", express.json({ limit: "64kb", strict: true }));
  app.use("/api", (req, _res, next) => {
    if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
      const expected = publicOrigin || `${req.protocol}://${req.get("host")}`;
      if (req.get("origin") !== expected || !req.is("application/json"))
        return next(
          new ApiError(
            403,
            "Acesso não autorizado por esta origem. Reabra o painel neste site.",
          ),
        );
    }
    next();
  });
  const requireSession = (req, _res, next) => {
    req.adminSession = sessions.get(req);
    if (!req.adminSession)
      return next(new ApiError(401, "Entre no painel para continuar."));
    if (req.method !== "GET") {
      const csrf = req.get("x-csrf-token") || "";
      if (
        !/^[a-f0-9]{64}$/.test(csrf) ||
        !timingSafeEqual(Buffer.from(csrf), Buffer.from(req.adminSession.csrf))
      )
        return next(
          new ApiError(403, "Sessão inválida. Entre novamente no painel."),
        );
    }
    next();
  };
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
      error: "Muitas tentativas. Aguarde 15 minutos antes de tentar novamente.",
    },
  });
  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.get("/api/menu", async (_req, res) => {
    const date = todayInBrazil(now());
    const state = await store.read();
    res.json(
      state.menus[date]
        ? { status: "published", ...state.menus[date] }
        : { status: "not-published", date },
    );
  });
  app.post("/api/admin/login", loginLimiter, async (req, res) => {
    if (!(await verifyPassword(req.body?.password, storedPassword)))
      throw new ApiError(401, "Senha incorreta. Tente novamente.");
    const { token, session } = sessions.create(req);
    res.cookie("ri_session", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: production,
      path: "/",
      maxAge: 8 * 60 * 60 * 1000,
    });
    res.json({ csrf: session.csrf, today: todayInBrazil(now()) });
  });
  app.get("/api/admin/session", requireSession, (req, res) =>
    res.json({ csrf: req.adminSession.csrf, today: todayInBrazil(now()) }),
  );
  app.post("/api/admin/logout", requireSession, (req, res) => {
    sessions.remove(req);
    res.clearCookie("ri_session", {
      httpOnly: true,
      sameSite: "strict",
      secure: production,
      path: "/",
    });
    res.json({ ok: true });
  });
  app.get("/api/admin/menu", requireSession, async (req, res) => {
    const date = req.query.date || todayInBrazil(now());
    if (!isMenuDate(date)) throw new ApiError(400, "Escolha uma data válida.");
    res.json(store.adminView(await store.read(), date));
  });
  app.post("/api/admin/menu/draft", requireSession, async (req, res) =>
    res.json(await store.save(req.body || {}, false, now().toISOString())),
  );
  app.post("/api/admin/menu/publish", requireSession, async (req, res) =>
    res.json(await store.save(req.body || {}, true, now().toISOString())),
  );
  app.post("/api/admin/menu/unpublish", requireSession, async (req, res) =>
    res.json(await store.unpublish(req.body || {})),
  );
  app.use("/api", (_req, res) =>
    res.status(404).json({ error: "Endereço não encontrado." }),
  );
  if (serveFrontend) {
    if (dev) {
      const { createServer } = await import("vite");
      const vite = await createServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
      app.locals.closeVite = () => vite.close();
    } else {
      app.use(express.static(frontendDir, { index: false, redirect: false }));
      app.get(/^\/(?!api(?:\/|$)).*/, async (req, res) => {
        const route = normalizePagePath(req.path);
        const metadata = route === "/admin" ? adminPage : publicPages[route];
        if (metadata && req.path !== route) return res.redirect(301, route);
        const template = await readFile(
          path.join(frontendDir, "index.html"),
          "utf8",
        );
        res.set("Cache-Control", "no-cache");
        if (!metadata) res.status(404).set("X-Robots-Tag", "noindex, nofollow");
        res
          .type("html")
          .send(
            pageDocument(
              template,
              metadata || missingPage,
              metadata && route !== "/admin" && publicOrigin
                ? publicOrigin + route
                : "",
            ),
          );
      });
    }
  }
  app.use((error, _req, res, _next) => {
    const status = error.status || 500;
    if (status >= 500) console.error("Falha no servidor:", error.message);
    res.status(status).json({
      error:
        status >= 500
          ? "Não foi possível salvar ou carregar o cardápio. Tente novamente."
          : error.type === "entity.parse.failed"
            ? "Dados inválidos."
            : error.message,
    });
  });
  return app;
}
