import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, mkdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createApp } from "./app.mjs";
import { createStore } from "./store.mjs";
import { priceToCents, todayInBrazil } from "../shared/menu.mjs";
import { publicPages, adminPage, missingPage } from "../shared/pages.mjs";

const password = "senha-exclusiva-dos-testes-2026";
const example = (date = "2026-12-16", priceCents = 2490) => ({
  date,
  title: "Almoço de teste",
  note: "Dados exclusivos do teste.",
  items: [
    {
      id: "prato-1",
      name: "Prato de teste",
      description: "Arroz e feijão.",
      category: "Pratos do dia",
      priceCents,
      available: true,
    },
  ],
});
async function fixture(t, { frontendTemplate } = {}) {
  const prefix = path.join(os.tmpdir(), "indep-menu-");
  const dataDir = await mkdtemp(prefix);
  const frontendDir = path.join(dataDir, "frontend-fixture");
  if (frontendTemplate) {
    await mkdir(frontendDir);
    await writeFile(path.join(frontendDir, "index.html"), frontendTemplate);
  }
  let clock = new Date("2026-12-16T15:00:00Z");
  const app = await createApp({
    dataDir,
    adminPassword: password,
    serveFrontend: Boolean(frontendTemplate),
    frontendDir,
    now: () => clock,
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let cookie = "",
    csrf = "";
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    assert.ok(
      path.resolve(dataDir).startsWith(prefix),
      "Limpeza limitada ao diretório temporário deste teste.",
    );
    await rm(dataDir, {
      recursive: true,
      force: true,
      maxRetries: 4,
      retryDelay: 100,
    });
  });
  async function request(
    url,
    { body, method = "GET", headers = {}, ...options } = {},
  ) {
    return fetch(base + url, {
      method,
      ...options,
      headers: {
        Origin: base,
        ...(cookie ? { Cookie: cookie } : {}),
        ...(csrf ? { "X-CSRF-Token": csrf } : {}),
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  }
  async function login() {
    const response = await request("/api/admin/login", {
      method: "POST",
      body: { password },
    });
    assert.equal(response.status, 200);
    cookie = response.headers.get("set-cookie").split(";")[0];
    csrf = (await response.json()).csrf;
    return response;
  }
  return {
    app,
    base,
    dataDir,
    request,
    login,
    setClock: (value) => {
      clock = new Date(value);
    },
  };
}

test("autenticação, cookie seguro para JavaScript, origem, CSRF e encerramento da sessão", async (t) => {
  const f = await fixture(t);
  assert.equal((await f.request("/api/admin/menu")).status, 401);
  assert.equal(
    (
      await f.request("/api/admin/login", {
        method: "POST",
        body: { password },
        headers: { Origin: "https://outro.example" },
      })
    ).status,
    403,
  );
  assert.equal(
    (
      await f.request("/api/admin/login", {
        method: "POST",
        body: { password: "errada" },
      })
    ).status,
    401,
  );
  const response = await f.login();
  assert.match(response.headers.get("set-cookie"), /HttpOnly/i);
  assert.match(response.headers.get("set-cookie"), /SameSite=Strict/i);
  assert.equal(
    (
      await f.request("/api/admin/menu/publish", {
        method: "POST",
        body: { revision: 0, menu: example() },
        headers: { "X-CSRF-Token": "errado" },
      })
    ).status,
    403,
  );
  assert.equal(
    (await f.request("/api/admin/logout", { method: "POST", body: {} })).status,
    200,
  );
  assert.equal((await f.request("/api/admin/menu")).status, 401);
});

test("páginas públicas abrem diretamente com títulos próprios; endereço inexistente retorna 404", async (t) => {
  const f = await fixture(t, {
    frontendTemplate:
      '<!doctype html><html lang="pt-BR"><head><title>Original</title><meta name="description" content="original"/><meta property="og:title" content="original"/><meta property="og:description" content="original"/></head><body><div id="root"></div></body></html>',
  });
  for (const [url, metadata] of Object.entries(publicPages)) {
    const response = await f.request(url);
    assert.equal(response.status, 200, url);
    const html = await response.text();
    assert.ok(html.includes(`<title>${metadata.title}</title>`), url);
    assert.ok(html.includes(metadata.description), url);
  }
  const admin = await f.request("/admin");
  assert.equal(admin.headers.get("x-robots-tag"), "noindex, nofollow");
  assert.ok((await admin.text()).includes(adminPage.title));
  const notFound = await f.request("/pagina-inexistente");
  assert.equal(notFound.status, 404);
  assert.ok((await notFound.text()).includes(missingPage.title));
  const slash = await f.request("/contato/", { redirect: "manual" });
  assert.equal(slash.status, 301);
  assert.equal(slash.headers.get("location"), "/contato");
});

test("rascunho não vaza; publicação é compartilhada e persiste ao reabrir o armazenamento", async (t) => {
  const f = await fixture(t);
  await f.login();
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).status,
    "not-published",
  );
  const draft = await f.request("/api/admin/menu/draft", {
    method: "POST",
    body: { revision: 0, menu: example() },
  });
  assert.equal(draft.status, 200);
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).status,
    "not-published",
  );
  const published = await f.request("/api/admin/menu/publish", {
    method: "POST",
    body: { revision: 1, menu: example() },
  });
  assert.equal(published.status, 200);
  const visitor = await fetch(f.base + "/api/menu");
  assert.equal(visitor.headers.get("cache-control"), "no-store");
  const data = await visitor.json();
  assert.equal(data.items[0].priceCents, 2490);
  const reopened = await createStore(f.dataDir);
  assert.equal(
    (await reopened.read()).menus["2026-12-16"].items[0].name,
    "Prato de teste",
  );
  assert.equal(
    (await f.request("/api/admin/menu?date=2026-12-17")).status,
    200,
  );
});

test("valida os valores e impede sobrescrita por uma janela desatualizada", async (t) => {
  const f = await fixture(t);
  await f.login();
  assert.equal(
    (
      await f.request("/api/admin/menu/publish", {
        method: "POST",
        body: { revision: 0, menu: example("2026-02-31") },
      })
    ).status,
    400,
  );
  assert.equal(
    (
      await f.request("/api/admin/menu/publish", {
        method: "POST",
        body: { revision: 0, menu: example("2026-12-16", 24.9) },
      })
    ).status,
    400,
  );
  const results = await Promise.all(
    [2490, 2590].map((price) =>
      f.request("/api/admin/menu/publish", {
        method: "POST",
        body: { revision: 0, menu: example("2026-12-16", price) },
      }),
    ),
  );
  assert.deepEqual(results.map((result) => result.status).sort(), [200, 409]);
  assert.equal((await (await f.request("/api/admin/menu")).json()).revision, 1);
});

test("o rascunho preserva o preço publicado e retirar do site é reversível", async (t) => {
  const f = await fixture(t);
  await f.login();
  await f.request("/api/admin/menu/publish", {
    method: "POST",
    body: { revision: 0, menu: example() },
  });
  await f.request("/api/admin/menu/draft", {
    method: "POST",
    body: { revision: 1, menu: example("2026-12-16", 2990) },
  });
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).items[0].priceCents,
    2490,
  );
  const result = await f.request("/api/admin/menu/unpublish", {
    method: "POST",
    body: { revision: 2, date: "2026-12-16" },
  });
  assert.equal(result.status, 200);
  const data = await result.json();
  assert.equal(data.menu.items[0].priceCents, 2990);
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).status,
    "not-published",
  );
  assert.equal(
    (
      await f.request("/api/admin/menu/publish", {
        method: "POST",
        body: { revision: 3, menu: data.menu },
      })
    ).status,
    200,
  );
});

test("meia-noite de São Paulo troca a data e nunca mostra ontem como hoje", async (t) => {
  const f = await fixture(t);
  await f.login();
  await f.request("/api/admin/menu/publish", {
    method: "POST",
    body: { revision: 0, menu: example() },
  });
  await f.request("/api/admin/menu/publish", {
    method: "POST",
    body: { revision: 1, menu: example("2026-12-17", 2990) },
  });
  f.setClock("2026-12-17T02:59:59Z");
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).items[0].priceCents,
    2490,
  );
  f.setClock("2026-12-17T03:00:00Z");
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).items[0].priceCents,
    2990,
  );
  f.setClock("2026-12-18T03:00:00Z");
  assert.equal(
    (await (await fetch(f.base + "/api/menu")).json()).status,
    "not-published",
  );
  assert.equal(todayInBrazil(new Date("2026-12-17T02:00:00Z")), "2026-12-16");
});

test("normaliza preço brasileiro sem arredondamentos monetários", () => {
  assert.equal(priceToCents("24,90"), 2490);
  assert.equal(priceToCents("24.9"), 2490);
  assert.equal(priceToCents(" R$ 24,90 "), 2490);
  for (const value of ["-1", "0", "24,999", "1e3", "abc", "1.234,56"])
    assert.equal(priceToCents(value), null);
});

test("limita tentativas e exige origem HTTPS para iniciar em produção", async (t) => {
  await assert.rejects(createApp({ production: true }), /HTTPS/);
  const f = await fixture(t);
  for (let index = 0; index < 10; index++)
    assert.equal(
      (
        await f.request("/api/admin/login", {
          method: "POST",
          body: { password: "errada" },
        })
      ).status,
      401,
    );
  assert.equal(
    (
      await f.request("/api/admin/login", {
        method: "POST",
        body: { password: "errada" },
      })
    ).status,
    429,
  );
});
