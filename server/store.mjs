import { mkdir, readFile, rename, open } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import {
  emptyMenu,
  isMenuDate,
  MENU_CATEGORIES,
  todayInBrazil,
} from "../shared/menu.mjs";

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function text(value, label, max, required = false) {
  if (
    typeof value !== "string" ||
    value.length > max ||
    (required && !value.trim())
  )
    throw new ApiError(
      400,
      `${label}: preencha um texto válido de até ${max} caracteres.`,
    );
  return value.trim();
}

export function validateMenu(input, { publishing = false } = {}) {
  if (!input || !isMenuDate(input.date))
    throw new ApiError(400, "Escolha uma data válida para o cardápio.");
  if (!Array.isArray(input.items) || input.items.length > 60)
    throw new ApiError(400, "O cardápio deve ter até 60 itens.");
  if (publishing && input.items.length === 0)
    throw new ApiError(400, "Adicione pelo menos um prato antes de publicar.");
  const ids = new Set();
  const items = input.items.map((item, index) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      !/^[a-zA-Z0-9-]{1,64}$/.test(item.id) ||
      ids.has(item.id)
    )
      throw new ApiError(
        400,
        "Há um identificador de prato inválido ou repetido.",
      );
    ids.add(item.id);
    if (!MENU_CATEGORIES.includes(item.category))
      throw new ApiError(400, `Escolha a categoria do item ${index + 1}.`);
    if (
      !Number.isInteger(item.priceCents) ||
      item.priceCents < 1 ||
      item.priceCents > 9999999
    )
      throw new ApiError(
        400,
        `Informe um preço válido para o item ${index + 1}.`,
      );
    if (typeof item.available !== "boolean")
      throw new ApiError(400, "Informe a disponibilidade dos pratos.");
    return {
      id: item.id,
      name: text(item.name, `Nome do item ${index + 1}`, 100, true),
      description: text(item.description, "Descrição", 400),
      category: item.category,
      priceCents: item.priceCents,
      available: item.available,
    };
  });
  return {
    date: input.date,
    title: text(input.title, "Título", 100, true),
    note: text(input.note, "Observação", 500),
    items,
  };
}

export async function atomicWrite(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${randomUUID()}.tmp`;
  const handle = await open(temporary, "wx", 0o600);
  try {
    await handle.writeFile(JSON.stringify(value, null, 2));
    await handle.sync();
  } finally {
    await handle.close();
  }
  await rename(temporary, file);
}

export async function createStore(dataDir) {
  const file = path.join(dataDir, "menus.json");
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(file);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await atomicWrite(file, {
      schemaVersion: 1,
      revision: 0,
      menus: {},
      drafts: {},
    });
  }
  async function read() {
    const state = JSON.parse(await readFile(file, "utf8"));
    if (
      state.schemaVersion !== 1 ||
      !state.menus ||
      !state.drafts ||
      !Number.isInteger(state.revision)
    )
      throw new Error("Formato inválido do armazenamento de cardápios.");
    return state;
  }
  await read();
  let queue = Promise.resolve();
  function mutate(expectedRevision, change) {
    const operation = queue.then(async () => {
      const state = await read();
      if (
        !Number.isInteger(expectedRevision) ||
        expectedRevision !== state.revision
      )
        throw new ApiError(
          409,
          "O cardápio foi alterado em outra janela. Recarregue antes de salvar.",
        );
      change(state);
      state.revision += 1;
      await atomicWrite(file, state);
      return state;
    });
    queue = operation.catch(() => {});
    return operation;
  }
  const adminView = (state, date) => {
    const previousDate = Object.keys(state.menus)
      .filter((key) => key < date)
      .sort()
      .at(-1);
    return {
      date,
      revision: state.revision,
      menu: state.drafts[date] || state.menus[date] || emptyMenu(date),
      published: state.menus[date] || null,
      hasDraft: Boolean(state.drafts[date]),
      previous: previousDate ? state.menus[previousDate] : null,
      dates: Object.keys(state.menus).sort().reverse().slice(0, 60),
    };
  };
  return {
    read,
    adminView,
    async save(input, publishing, timestamp) {
      const menu = validateMenu(input.menu, { publishing });
      if (publishing && menu.date < todayInBrazil(new Date(timestamp)))
        throw new ApiError(
          400,
          "Escolha hoje ou uma data futura para publicar.",
        );
      const state = await mutate(input.revision, (state) => {
        if (publishing) {
          state.menus[menu.date] = { ...menu, publishedAt: timestamp };
          delete state.drafts[menu.date];
        } else state.drafts[menu.date] = menu;
      });
      return adminView(state, menu.date);
    },
    async unpublish(input) {
      if (!isMenuDate(input.date)) throw new ApiError(400, "Data inválida.");
      const state = await mutate(input.revision, (state) => {
        const published = state.menus[input.date];
        if (published) {
          const { publishedAt, ...draft } = published;
          state.drafts[input.date] ||= draft;
          delete state.menus[input.date];
        }
      });
      return adminView(state, input.date);
    },
  };
}
