import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MessageCircle,
  RefreshCw,
  Utensils,
} from "lucide-react";
import { formatMenuDate, formatPrice, todayInBrazil } from "../shared/menu.mjs";
import { menuRequest } from "./menu-api";
import "./daily-menu.css";

export function MenuItems({ menu, onOrder, preview = false }) {
  const [category, setCategory] = useState("Todos");
  const categories = [
    "Todos",
    ...new Set(menu.items.map((item) => item.category)),
  ];
  const activeCategory = categories.includes(category) ? category : "Todos";
  const items = menu.items.filter(
    (item) => activeCategory === "Todos" || item.category === activeCategory,
  );
  return (
    <>
      {categories.length > 2 && (
        <div
          className="filters daily-filters"
          role="group"
          aria-label="Categorias do cardápio do dia"
        >
          {categories.map((value) => (
            <button
              key={value}
              className={activeCategory === value ? "active" : ""}
              aria-pressed={activeCategory === value}
              onClick={() => setCategory(value)}
              type="button"
            >
              {value}
            </button>
          ))}
        </div>
      )}
      <div className="daily-dishes">
        {items.map((item) => (
          <article
            className={`daily-dish ${item.available ? "" : "daily-dish--unavailable"}`}
            key={item.id}
          >
            <div className="daily-dish-content">
              <span className="eyebrow">{item.category}</span>
              <h3>{item.name || "Nome do prato"}</h3>
              {item.description && <p>{item.description}</p>}
              <span
                className={`daily-availability ${item.available ? "" : "is-unavailable"}`}
              >
                {item.available ? (
                  <>
                    <Check size={12} /> Disponível
                  </>
                ) : (
                  "Esgotado"
                )}
              </span>
            </div>
            <div className="daily-dish-order">
              <strong>
                {Number.isInteger(item.priceCents)
                  ? formatPrice(item.priceCents)
                  : "R$ —"}
              </strong>
              {!preview && (
                <button
                  className="text-button"
                  disabled={!item.available}
                  onClick={() =>
                    onOrder(`${item.name} — ${formatPrice(item.priceCents)}`)
                  }
                  aria-label={`Pedir ${item.name}`}
                >
                  Pedir <ArrowUpRight size={16} />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default function DailyMenu({ todayLink, onOrder }) {
  const [state, setState] = useState({ loading: true, data: null, error: "" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    let current;
    async function load() {
      current?.abort();
      setState((value) =>
        value.data?.date && value.data.date !== todayInBrazil()
          ? { loading: true, data: null, error: "" }
          : value,
      );
      const controller = new AbortController();
      current = controller;
      const timeout = setTimeout(() => controller.abort("timeout"), 12000);
      try {
        const data = await menuRequest("/api/menu", {
          signal: controller.signal,
        });
        if (active && current === controller)
          setState({ loading: false, data, error: "" });
      } catch (error) {
        if (
          active &&
          current === controller &&
          (!controller.signal.aborted || controller.signal.reason === "timeout")
        )
          setState({
            loading: false,
            data: null,
            error:
              "Não foi possível carregar o cardápio agora. Tente novamente ou fale com a equipe.",
          });
      } finally {
        clearTimeout(timeout);
      }
    }
    load();
    const timer = setInterval(load, 60000);
    const visible = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", visible);
    return () => {
      active = false;
      current?.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [attempt]);
  const menu = state.data?.status === "published" ? state.data : null;
  return (
    <section
      id="cardapio-do-dia"
      className="daily-menu-section"
      aria-labelledby="daily-menu-title"
    >
      <div className="wrap daily-menu-panel daily-menu-panel--live">
        <div className="daily-menu-intro">
          <div className="daily-menu-icon" aria-hidden="true">
            <CalendarDays size={32} strokeWidth={1.3} />
          </div>
          <div className="daily-menu-copy">
            <span className="eyebrow">FRESQUINHO, DO JEITO QUE VOCÊ GOSTA</span>
            <h2 id="daily-menu-title">
              O cardápio <em>de hoje.</em>
            </h2>
            <p>Escolha seu prato e leve o nosso tempero para o seu dia.</p>
          </div>
          {state.data?.date && (
            <span className="daily-menu-date">
              <Clock3 size={15} />
              {formatMenuDate(state.data.date)}
            </span>
          )}
        </div>
        <div
          className="daily-menu-body"
          aria-live="polite"
          aria-busy={state.loading}
        >
          {state.loading && (
            <div className="daily-empty">
              <Utensils size={24} />
              <p>Preparando o cardápio para você…</p>
            </div>
          )}
          {state.error && (
            <div className="daily-empty" role="status">
              <p>{state.error}</p>
              <button
                className="text-button"
                onClick={() => {
                  setState({ loading: true, data: null, error: "" });
                  setAttempt(attempt + 1);
                }}
              >
                <RefreshCw size={15} /> Tentar novamente
              </button>
            </div>
          )}
          {!state.loading && !state.error && !menu && (
            <div className="daily-empty">
              <Utensils size={27} strokeWidth={1.4} />
              <h3>O cardápio de hoje está sendo preparado.</h3>
              <p>
                Em breve, os pratos e valores do dia estarão aqui. Enquanto
                isso, nossa equipe ajuda você pelo WhatsApp.
              </p>
            </div>
          )}
          {menu && (
            <>
              <div className="daily-published-heading">
                <h3>{menu.title}</h3>
                <span>Preços em reais</span>
              </div>
              {menu.note && <p className="daily-menu-note">{menu.note}</p>}
              <MenuItems menu={menu} onOrder={onOrder} />
            </>
          )}
        </div>
        <div className="daily-menu-bottom">
          <p>
            {menu
              ? "Cardápio válido para a data acima. A equipe confirma o pedido e a disponibilidade."
              : "Comida caseira e o carinho de sempre."}
          </p>
          <a
            className="text-button"
            target="_blank"
            rel="noopener noreferrer"
            href={todayLink}
          >
            <MessageCircle size={16} /> Falar com o restaurante{" "}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
