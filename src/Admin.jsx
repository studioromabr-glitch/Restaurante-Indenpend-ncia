import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Check,
  Copy,
  Eye,
  FileText,
  LockKeyhole,
  LogOut,
  Plus,
  Save,
  Send,
  Trash2,
  Utensils,
} from "lucide-react";
import {
  emptyMenu,
  formatMenuDate,
  MENU_CATEGORIES,
  priceToCents,
  todayInBrazil,
} from "../shared/menu.mjs";
import { menuRequest } from "./menu-api";
import { MenuItems } from "./DailyMenu";
import "./admin.css";

const editable = (menu) => ({
  ...menu,
  items: menu.items.map((item) => ({
    ...item,
    price: (item.priceCents / 100).toFixed(2).replace(".", ","),
  })),
});
const itemId = () => crypto.randomUUID();

export default function Admin() {
  const [session, setSession] = useState(undefined);
  const [password, setPassword] = useState("");
  const [date, setDate] = useState(todayInBrazil());
  const [loaded, setLoaded] = useState(null);
  const [menu, setMenu] = useState(editable(emptyMenu()));
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileView, setMobileView] = useState("edit");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    document.title = "Painel do cardápio | Restaurante Independência";
    let active = true;
    menuRequest("/api/admin/session")
      .then((value) => {
        if (active) {
          setSession(value);
          setDate(value.today);
        }
      })
      .catch((err) => {
        if (active) {
          setSession(null);
          if (err.status !== 401) setError(err.message);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setNotice("");
    menuRequest(`/api/admin/menu?date=${date}`, { signal: controller.signal })
      .then((data) => {
        setLoaded(data);
        setMenu(editable(data.menu));
        setDirty(false);
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message);
          if (err.status === 401) setSession(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [session, date, reload]);

  useEffect(() => {
    const beforeUnload = (event) => {
      if (dirty) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [dirty]);

  async function login(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await menuRequest("/api/admin/login", {
        method: "POST",
        body: { password },
      });
      setPassword("");
      setDate(result.today);
      setSession(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  function update(changes) {
    setMenu((value) => ({ ...value, ...changes }));
    setDirty(true);
    setNotice("");
  }
  function changeItem(id, changes) {
    update({
      items: menu.items.map((item) =>
        item.id === id ? { ...item, ...changes } : item,
      ),
    });
  }
  function addItem() {
    update({
      items: [
        ...menu.items,
        {
          id: itemId(),
          name: "",
          description: "",
          category: MENU_CATEGORIES[0],
          price: "",
          available: true,
        },
      ],
    });
    setMobileView("edit");
  }
  function moveItem(index, direction) {
    const items = [...menu.items];
    [items[index], items[index + direction]] = [
      items[index + direction],
      items[index],
    ];
    update({ items });
  }
  function changeDate(value) {
    if (!value || value === date) return;
    if (
      dirty &&
      !window.confirm(
        "Há alterações não salvas. Deseja trocar a data e descartá-las?",
      )
    )
      return;
    setDirty(false);
    setLoaded(null);
    setDate(value);
  }
  async function save(event) {
    event.preventDefault();
    const publishing = event.nativeEvent.submitter?.value === "publish";
    if (!menu.title.trim()) {
      setError("Preencha o título do cardápio.");
      setMobileView("edit");
      return;
    }
    const items = menu.items.map(({ price, ...item }) => ({
      ...item,
      priceCents: priceToCents(price),
    }));
    const invalid = items.findIndex(
      (item) => !item.name.trim() || item.priceCents === null,
    );
    if (invalid !== -1) {
      setMobileView("edit");
      setError(
        `Preencha o nome e um preço válido no prato ${invalid + 1}. Use, por exemplo, 24,90.`,
      );
      return;
    }
    if (publishing && items.length === 0) {
      setError("Adicione pelo menos um prato antes de publicar.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await menuRequest(
        `/api/admin/menu/${publishing ? "publish" : "draft"}`,
        {
          method: "POST",
          csrf: session.csrf,
          body: {
            revision: loaded.revision,
            menu: { date, title: menu.title, note: menu.note, items },
          },
        },
      );
      setLoaded(data);
      setMenu(editable(data.menu));
      setDirty(false);
      setNotice(
        publishing
          ? date > session.today
            ? "Cardápio programado! Ele aparecerá no site na data escolhida."
            : "Cardápio publicado! Os pratos e preços já estão disponíveis no site."
          : "Rascunho salvo. Para mostrar as alterações aos clientes, publique o cardápio.",
      );
    } catch (err) {
      setError(err.message);
      if (err.status === 401) setSession(null);
    } finally {
      setBusy(false);
    }
  }
  async function unpublish() {
    if (
      !window.confirm(
        "Retirar este cardápio do site? Os pratos serão mantidos no rascunho para publicar novamente.",
      )
    )
      return;
    if (
      dirty &&
      !window.confirm(
        "O rascunho aberto tem alterações não salvas. Continuar e recarregar a versão salva?",
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const data = await menuRequest("/api/admin/menu/unpublish", {
        method: "POST",
        csrf: session.csrf,
        body: { date, revision: loaded.revision },
      });
      setLoaded(data);
      setMenu(editable(data.menu));
      setDirty(false);
      setNotice("Cardápio retirado do site e mantido no rascunho.");
    } catch (err) {
      setError(err.message);
      if (err.status === 401) setSession(null);
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    if (
      dirty &&
      !window.confirm("Há alterações não salvas. Deseja sair mesmo assim?")
    )
      return;
    setBusy(true);
    try {
      await menuRequest("/api/admin/logout", {
        method: "POST",
        csrf: session.csrf,
        body: {},
      });
      setDirty(false);
      setSession(null);
      setLoaded(null);
      setNotice("");
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  function copyPrevious() {
    if (
      menu.items.length &&
      !window.confirm(
        "Substituir os pratos abertos pelos do último cardápio? Você poderá editar tudo antes de publicar.",
      )
    )
      return;
    const previous = editable(loaded.previous);
    update({
      ...previous,
      date,
      items: previous.items.map((item) => ({
        ...item,
        id: itemId(),
        available: true,
      })),
    });
  }
  const previewMenu = {
    ...menu,
    items: menu.items.map((item) => ({
      ...item,
      priceCents: priceToCents(item.price),
    })),
  };
  const published = loaded?.published;
  const status =
    dirty || loaded?.hasDraft
      ? "Rascunho"
      : published
        ? date > session?.today
          ? "Programado"
          : "Publicado"
        : "Não publicado";
  if (session === undefined)
    return (
      <main className="admin-loading">
        <Utensils size={28} />
        <p>Abrindo o painel…</p>
      </main>
    );
  if (!session)
    return (
      <main className="admin-login">
        <a href="/" className="admin-back">
          Voltar para o site <ArrowUpRight size={15} />
        </a>
        <div className="admin-login-card">
          <img
            src="/images/logo-original.png"
            width="150"
            height="134"
            alt="Restaurante Independência"
          />
          <span className="eyebrow">PAINEL DO RESTAURANTE</span>
          <h1>
            O almoço de hoje
            <br />
            começa <em>por aqui.</em>
          </h1>
          <p>Entre para atualizar os pratos e os preços do cardápio.</p>
          <form onSubmit={login}>
            <label htmlFor="admin-password">Senha de acesso</label>
            <div className="admin-password">
              <LockKeyhole size={18} />
              <input
                id="admin-password"
                type="password"
                required
                minLength="12"
                maxLength="256"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            {error && (
              <p className="admin-alert admin-alert--error" role="alert">
                {error}
              </p>
            )}
            <button className="button button--dark" disabled={busy}>
              {busy ? "Entrando…" : "Entrar no painel"}{" "}
              <ArrowUpRight size={17} />
            </button>
          </form>
          <small>Acesso exclusivo da equipe do restaurante.</small>
        </div>
      </main>
    );
  return (
    <div className="admin-page">
      <header className="admin-header">
        <a className="admin-wordmark" href="/admin">
          <Utensils size={21} />
          <span>
            Independência<small>PAINEL DO CARDÁPIO</small>
          </span>
        </a>
        <div>
          <a
            href="/#cardapio-do-dia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-button"
          >
            Ver site <ArrowUpRight size={16} />
          </a>
          <button
            className="admin-quiet-button"
            onClick={logout}
            disabled={busy}
          >
            <LogOut size={16} /> Sair
          </button>
        </div>
      </header>
      <main className="admin-main">
        <div className="admin-heading">
          <div>
            <span className="eyebrow">DA SUA COZINHA PARA O SITE</span>
            <h1>
              O que tem de bom <em>hoje?</em>
            </h1>
            <p>
              Atualize os pratos, confira a prévia e publique. Simples assim.
            </p>
          </div>
          <span
            className={`admin-status ${published && !dirty && !loaded?.hasDraft ? "is-published" : ""}`}
          >
            <span />
            {status}
          </span>
        </div>
        <div className="admin-date-bar">
          <div>
            <CalendarDays size={21} />
            <label htmlFor="menu-date">
              Data do cardápio
              <input
                id="menu-date"
                type="date"
                required
                min="2020-01-01"
                max="2099-12-31"
                value={date}
                disabled={busy}
                onChange={(event) => changeDate(event.target.value)}
              />
            </label>
          </div>
          <span>
            {formatMenuDate(date)}
            <small>
              Horário de Brasília. Cardápios futuros entram no dia escolhido.
            </small>
          </span>
          <button
            className="admin-quiet-button"
            disabled={!loaded?.previous || busy || loading}
            onClick={copyPrevious}
          >
            <Copy size={17} /> Usar último cardápio
          </button>
        </div>
        {error && (
          <div className="admin-alert admin-alert--error" role="alert">
            <span>{error}</span>
            <button
              onClick={() => {
                if (
                  dirty &&
                  !window.confirm(
                    "Descartar as alterações abertas e recarregar?",
                  )
                )
                  return;
                setReload(reload + 1);
              }}
            >
              Recarregar dados
            </button>
          </div>
        )}
        {notice && (
          <p className="admin-alert admin-alert--success" role="status">
            <Check size={18} />
            {notice}
          </p>
        )}
        {loading ? (
          <div className="admin-loading">
            <p>Carregando o cardápio…</p>
          </div>
        ) : (
          loaded && (
            <>
              <div
                className="admin-mobile-tabs"
                role="group"
                aria-label="Visualização do painel"
              >
                <button
                  aria-pressed={mobileView === "edit"}
                  onClick={() => setMobileView("edit")}
                >
                  <FileText size={16} /> Editar
                </button>
                <button
                  aria-pressed={mobileView === "preview"}
                  onClick={() => setMobileView("preview")}
                >
                  <Eye size={16} /> Prévia
                </button>
              </div>
              <div className={`admin-workspace admin-view-${mobileView}`}>
                <form
                  id="menu-editor"
                  className="admin-editor"
                  onSubmit={save}
                  noValidate
                >
                  <fieldset disabled={busy}>
                    <div className="admin-section-title">
                      <span>01</span>
                      <div>
                        <h2>O cardápio</h2>
                        <p>Uma apresentação para os clientes.</p>
                      </div>
                    </div>
                    <label htmlFor="menu-title">Título</label>
                    <input
                      id="menu-title"
                      value={menu.title}
                      maxLength="100"
                      required
                      onChange={(event) =>
                        update({ title: event.target.value })
                      }
                    />
                    <label htmlFor="menu-note">
                      Aviso ou acompanhamentos <span>(opcional)</span>
                    </label>
                    <textarea
                      id="menu-note"
                      rows="2"
                      value={menu.note}
                      maxLength="500"
                      placeholder="Ex.: Os marmitex acompanham arroz e feijão."
                      onChange={(event) => update({ note: event.target.value })}
                    />
                    <div className="admin-section-title admin-items-heading">
                      <span>02</span>
                      <div>
                        <h2>Pratos e preços</h2>
                        <p>Marque como esgotado quando um prato acabar.</p>
                      </div>
                      <strong>
                        {menu.items.length}{" "}
                        {menu.items.length === 1 ? "item" : "itens"}
                      </strong>
                    </div>
                    {menu.items.length === 0 && (
                      <div className="admin-empty">
                        <Utensils size={28} />
                        <h3>Vamos montar o cardápio?</h3>
                        <p>
                          Adicione o primeiro prato ou reutilize o último
                          cardápio.
                        </p>
                      </div>
                    )}
                    {menu.items.map((item, index) => (
                      <article
                        className="admin-item"
                        key={item.id}
                        aria-label={`Editar prato ${index + 1}`}
                      >
                        <div className="admin-item-top">
                          <span>
                            PRATO {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <button
                              type="button"
                              className="icon-button"
                              aria-label={`Mover prato ${index + 1} para cima`}
                              disabled={index === 0}
                              onClick={() => moveItem(index, -1)}
                            >
                              <ArrowUp size={16} />
                            </button>
                            <button
                              type="button"
                              className="icon-button"
                              aria-label={`Mover prato ${index + 1} para baixo`}
                              disabled={index === menu.items.length - 1}
                              onClick={() => moveItem(index, 1)}
                            >
                              <ArrowDown size={16} />
                            </button>
                            <button
                              type="button"
                              className="icon-button admin-remove"
                              aria-label={`Remover prato ${index + 1}`}
                              onClick={() =>
                                update({
                                  items: menu.items.filter(
                                    (value) => value.id !== item.id,
                                  ),
                                })
                              }
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                        <label htmlFor={`name-${item.id}`}>
                          Nome do prato {index + 1}
                        </label>
                        <input
                          id={`name-${item.id}`}
                          value={item.name}
                          required
                          maxLength="100"
                          placeholder="Ex.: Carne de panela com mandioca"
                          onChange={(event) =>
                            changeItem(item.id, { name: event.target.value })
                          }
                        />
                        <div className="admin-item-fields">
                          <div>
                            <label htmlFor={`price-${item.id}`}>
                              Preço do prato {index + 1} (R$)
                            </label>
                            <input
                              id={`price-${item.id}`}
                              value={item.price}
                              type="text"
                              inputMode="decimal"
                              required
                              maxLength="9"
                              placeholder="Ex.: 24,90"
                              onChange={(event) =>
                                changeItem(item.id, {
                                  price: event.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <label htmlFor={`category-${item.id}`}>
                              Categoria do prato {index + 1}
                            </label>
                            <select
                              id={`category-${item.id}`}
                              value={item.category}
                              onChange={(event) =>
                                changeItem(item.id, {
                                  category: event.target.value,
                                })
                              }
                            >
                              {MENU_CATEGORIES.map((category) => (
                                <option key={category}>{category}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <label htmlFor={`description-${item.id}`}>
                          Descrição do prato {index + 1} <span>(opcional)</span>
                        </label>
                        <textarea
                          id={`description-${item.id}`}
                          rows="2"
                          value={item.description}
                          maxLength="400"
                          placeholder="Ingredientes ou acompanhamentos"
                          onChange={(event) =>
                            changeItem(item.id, {
                              description: event.target.value,
                            })
                          }
                        />
                        <label className="admin-available">
                          <input
                            type="checkbox"
                            aria-label={`Disponibilidade do prato ${index + 1}`}
                            checked={item.available}
                            onChange={(event) =>
                              changeItem(item.id, {
                                available: event.target.checked,
                              })
                            }
                          />{" "}
                          Disponível para pedidos{" "}
                          <span>
                            {item.available
                              ? ""
                              : "Aparecerá como esgotado no site"}
                          </span>
                        </label>
                      </article>
                    ))}
                    <button
                      type="button"
                      className="admin-add"
                      disabled={menu.items.length >= 60}
                      onClick={addItem}
                    >
                      <Plus size={19} /> Adicionar prato
                    </button>
                  </fieldset>
                </form>
                <aside className="admin-preview">
                  <div className="admin-preview-label">
                    <Eye size={17} />
                    <span>PRÉVIA PARA O CLIENTE</span>
                  </div>
                  <div className="admin-preview-paper">
                    <span className="eyebrow">{formatMenuDate(date)}</span>
                    <h2>{menu.title || "Cardápio do dia"}</h2>
                    {menu.note && (
                      <p className="daily-menu-note">{menu.note}</p>
                    )}
                    {menu.items.length ? (
                      <MenuItems menu={previewMenu} preview />
                    ) : (
                      <div className="admin-empty">
                        <Utensils size={30} />
                        <p>Os pratos adicionados aparecerão aqui.</p>
                      </div>
                    )}
                  </div>
                  <p className="admin-preview-help">
                    Esta é uma prévia. As alterações só aparecem no site depois
                    de publicar.
                  </p>
                  {published && (
                    <button
                      type="button"
                      className="admin-unpublish"
                      disabled={busy}
                      onClick={unpublish}
                    >
                      Retirar este cardápio do site
                    </button>
                  )}
                </aside>
              </div>
              <div className="admin-actions">
                <span>
                  <span
                    className={dirty ? "admin-dirty-dot" : "admin-saved-dot"}
                  />
                  {dirty ? "Alterações não salvas" : "Tudo salvo"}
                  <small>
                    {published
                      ? "Você pode atualizar e publicar novamente."
                      : "O rascunho fica visível apenas para a equipe."}
                  </small>
                </span>
                <div>
                  <button
                    className="button admin-save"
                    type="submit"
                    form="menu-editor"
                    value="draft"
                    disabled={busy}
                  >
                    <Save size={17} /> Salvar rascunho
                  </button>
                  <button
                    className="button button--dark"
                    type="submit"
                    form="menu-editor"
                    value="publish"
                    disabled={busy}
                  >
                    <Send size={17} />
                    {busy
                      ? "Salvando…"
                      : date > session.today
                        ? "Programar cardápio"
                        : "Publicar cardápio"}
                  </button>
                </div>
              </div>
            </>
          )
        )}
      </main>
      <footer className="admin-footer">
        Restaurante Independência · Seu tempero, atualizado todos os dias.
      </footer>
    </div>
  );
}
