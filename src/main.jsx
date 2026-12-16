import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  CookingPot,
  Flame,
  Heart,
  Camera,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Utensils,
  X,
} from "lucide-react";
import "./styles.css";

const business = {
  name: "Restaurante Independência",
  phone: "(19) 3869-6000",
  whatsapp: "551938696000",
  instagram: "https://www.instagram.com/restauranteindependencia/",
  maps: "https://www.google.com/maps/search/?api=1&query=Restaurante+Independ%C3%AAncia+Av.+Independ%C3%AAncia+114+Valinhos+SP",
};

const whatsappLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
const todayLink = whatsappLink(
  "Olá! Gostaria de conhecer o cardápio de hoje do Restaurante Independência.",
);
const dishes = [
  {
    id: "panela",
    name: "Carne de panela com mandioca",
    category: "Da panela",
    image: "/images/comida-caseira.webp",
    label: "Sabor de casa",
    description:
      "Um clássico da comida brasileira, com aquele tempero que abraça.",
    icon: CookingPot,
  },
  {
    id: "frango",
    name: "Frango grelhado",
    category: "Grelhados",
    image: "/images/frango-grelhado.webp",
    label: "Do jeitinho que você gosta",
    description: "Douradinho, bem temperado e com os acompanhamentos do dia.",
    icon: Flame,
  },
  {
    id: "salada",
    name: "Saladas e acompanhamentos",
    category: "Saladas",
    image: "/images/salada.webp",
    label: "Cor e frescor",
    description: "Uma seleção para trazer mais variedade e cor ao seu almoço.",
    icon: Leaf,
  },
];

function ExternalLink({ children, className = "", ...props }) {
  return (
    <a
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}

function Brand({ footer = false, onClick }) {
  return (
    <a
      href="#inicio"
      className={`brand ${footer ? "brand--footer" : ""}`}
      aria-label="Restaurante Independência — início"
      onClick={onClick}
    >
      <img
        src="/images/logo-original.png"
        width="250"
        height="223"
        alt="Logo original Restaurante Independência, desde 1991"
      />
    </a>
  );
}

function OrderDialog({ initialDish, onClose }) {
  const dialog = useRef(null);
  const [type, setType] = useState("Marmitex");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState(
    initialDish ? `Tenho interesse em ${initialDish}.` : "",
  );
  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);
  const message = `Olá, Restaurante Independência! Gostaria de consultar o cardápio de hoje e os valores.\nInteresse: ${type}.\nQuantidade: ${quantity}.${notes.trim() ? `\nObservações: ${notes.trim()}` : ""}\nPodem confirmar a disponibilidade e as opções de retirada?`;
  function submit(event) {
    event.preventDefault();
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }
  return (
    <dialog
      ref={dialog}
      className="order-dialog"
      aria-labelledby="order-title"
      aria-describedby="order-note"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="order-dialog__inner">
        <button
          className="icon-button dialog-close"
          onClick={onClose}
          aria-label="Fechar pedido"
        >
          <X size={22} />
        </button>
        <span className="eyebrow">VAMOS CONVERSAR?</span>
        <h2 id="order-title">
          Seu almoço começa <em>por aqui.</em>
        </h2>
        <p id="order-note">
          Conte o que você procura. Nossa equipe confirma o cardápio, os valores
          e a retirada pelo WhatsApp.
        </p>
        <form onSubmit={submit}>
          <label htmlFor="order-type">O que você gostaria?</label>
          <select
            id="order-type"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option>Marmitex</option>
            <option>Prato feito</option>
            <option>Buffet no restaurante</option>
            <option>Informações sobre o cardápio</option>
          </select>
          <label htmlFor="order-quantity">Para quantas pessoas?</label>
          <div className="quantity-control">
            <button
              type="button"
              aria-label="Diminuir quantidade"
              disabled={quantity <= 1}
              onClick={() => setQuantity(quantity - 1)}
            >
              <Minus size={18} />
            </button>
            <input
              id="order-quantity"
              type="number"
              inputMode="numeric"
              min="1"
              max="30"
              required
              value={quantity}
              onChange={(event) =>
                setQuantity(
                  event.target.value === "" ? "" : Number(event.target.value),
                )
              }
            />
            <button
              type="button"
              aria-label="Aumentar quantidade"
              disabled={quantity >= 30}
              onClick={() => setQuantity(Number(quantity) + 1)}
            >
              <Plus size={18} />
            </button>
          </div>
          <label htmlFor="order-notes">
            Alguma preferência? <span>(opcional)</span>
          </label>
          <textarea
            id="order-notes"
            rows="3"
            maxLength="500"
            placeholder="Conte suas preferências ou tire uma dúvida…"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <button type="submit" className="button button--dark">
            <MessageCircle size={19} /> Continuar no WhatsApp{" "}
            <ArrowUpRight size={18} />
          </button>
          <small>O pedido será combinado diretamente com a equipe.</small>
        </form>
      </div>
    </dialog>
  );
}

function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [order, setOrder] = useState(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const shownDishes = dishes.filter(
    (dish) => filter === "Todos" || dish.category === filter,
  );
  const closeMenu = () => setMobileMenu(false);
  const openOrder = (dish = "") => {
    setMobileMenu(false);
    setOrder({ dish });
  };
  useEffect(() => {
    if (!mobileMenu) return;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
        menuButtonRef.current?.focus();
      }
    };
    const handleOutside = (event) => {
      if (
        !menuRef.current?.contains(event.target) &&
        !menuButtonRef.current?.contains(event.target)
      )
        setMobileMenu(false);
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, [mobileMenu]);
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="masthead" id="inicio">
        <div className="announcement">
          <span>COMIDA DE VERDADE. HISTÓRIA DE FAMÍLIA.</span>
          <span className="announcement__location">
            <MapPin size={12} /> Valinhos, SP
          </span>
        </div>
        <header className="header wrap">
          <Brand onClick={closeMenu} />
          <nav
            ref={menuRef}
            id="main-nav"
            className={`navigation ${mobileMenu ? "is-open" : ""}`}
            aria-label="Navegação principal"
          >
            <a href="#cardapio-do-dia" onClick={closeMenu}>
              Cardápio do dia
            </a>
            <a href="#historia" onClick={closeMenu}>
              Nossa história
            </a>
            <a href="#marmitex" onClick={closeMenu}>
              Marmitex
            </a>
            <a href="#visite" onClick={closeMenu}>
              Como chegar
            </a>
            <button
              className="button button--gold mobile-order"
              onClick={() => openOrder()}
            >
              Fazer meu pedido <ArrowUpRight size={16} />
            </button>
          </nav>
          <button
            className="button button--outline header-order"
            onClick={() => openOrder()}
          >
            <MessageCircle size={17} /> Peça pelo WhatsApp{" "}
            <ArrowUpRight size={16} />
          </button>
          <button
            ref={menuButtonRef}
            className="icon-button menu-toggle"
            aria-label={mobileMenu ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenu}
            aria-controls="main-nav"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </header>
      </div>
      <main id="conteudo">
        <div className="dark-intro">
          <section className="hero wrap" aria-labelledby="hero-title">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">
                <span className="little-line" /> À MESA COM VALINHOS DESDE 1991
              </div>
              <h1 id="hero-title">
                Tem sabor.
                <br />
                Tem história.
                <br />
                <em>Tem gosto de casa.</em>
              </h1>
              <p>
                Há mais de 30 anos, o nosso tempero faz parte do seu dia. Comida
                caseira, mesa farta e o carinho de sempre.
              </p>
              <div className="hero-actions">
                <a className="button button--gold" href="#cardapio-do-dia">
                  Ver cardápio do dia <ArrowRight size={18} />
                </a>
                <button
                  className="text-button text-button--light"
                  onClick={() => openOrder()}
                >
                  Pedir marmitex <ArrowUpRight size={17} />
                </button>
              </div>
              <div className="hero-details">
                <span>
                  <Utensils size={16} /> Buffet & marmitex
                </span>
                <span>
                  <Clock3 size={16} /> Almoço até as 14h
                </span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <img
                  src="/images/comida-caseira.webp"
                  alt="Imagem ilustrativa de um almoço brasileiro com carne de panela, mandioca, arroz, feijão e couve"
                  width="1536"
                  height="1024"
                  fetchPriority="high"
                />
              </div>
              <div className="tradition-seal">
                <span>FEITO COM CARINHO</span>
                <Heart size={22} strokeWidth={1.3} />
                <strong>
                  Desde
                  <br />
                  <i>1991</i>
                </strong>
                <span>SERVIDO COM HISTÓRIA</span>
              </div>
              <span className="hero-photo-caption">
                O simples, feito com capricho. <span>Imagem ilustrativa.</span>
              </span>
              <div className="photo-note">
                <span className="note-line" /> É como almoçar em casa.
              </div>
            </div>
            <a
              href="#sabores"
              className="scroll-cue"
              aria-label="Explore nossos sabores"
            >
              <ArrowDown size={17} />
              <span>PUXE UMA CADEIRA</span>
            </a>
          </section>
        </div>

        <div className="values-strip" aria-label="O nosso jeito de cozinhar">
          <div className="wrap values-inner">
            <span>Tempero caseiro</span>
            <span aria-hidden="true">✦</span>
            <span>Tradição à mesa</span>
            <span aria-hidden="true">✦</span>
            <span>Comida de verdade</span>
            <span aria-hidden="true">✦</span>
            <span>Feito com carinho</span>
            <span aria-hidden="true">✦</span>
            <span>Desde 1991</span>
          </div>
        </div>

        <section
          id="cardapio-do-dia"
          className="daily-menu-section"
          aria-labelledby="daily-menu-title"
        >
          <div className="wrap daily-menu-panel">
            <div className="daily-menu-icon" aria-hidden="true">
              <CalendarDays size={32} strokeWidth={1.3} />
            </div>
            <div className="daily-menu-copy">
              <span className="eyebrow">CARDÁPIO DO DIA</span>
              <h2 id="daily-menu-title">
                Todo dia, <em>um novo sabor.</em>
              </h2>
              <p>
                Cada dia, uma seleção de pratos com o nosso tempero caseiro.
                Consulte as opções e os valores de hoje e escolha seu almoço.
              </p>
            </div>
            <div className="daily-menu-action">
              <ExternalLink className="button button--dark" href={todayLink}>
                <MessageCircle size={18} /> Consultar cardápio do dia
                <ArrowUpRight size={17} />
              </ExternalLink>
              <span>Peça o cardápio de hoje pelo WhatsApp.</span>
            </div>
          </div>
        </section>

        <section
          id="sabores"
          className="menu-section section-space"
          aria-labelledby="menu-title"
        >
          <div className="wrap">
            <div className="section-heading menu-heading">
              <div>
                <span className="eyebrow">
                  DA NOSSA COZINHA PARA A SUA MESA
                </span>
                <h2 id="menu-title">
                  Seu almoço, <em>do seu jeito.</em>
                </h2>
              </div>
              <p>
                Tem os clássicos que você ama e a variedade que combina com o
                seu dia. Escolha seu sabor favorito.
              </p>
            </div>
            <div className="menu-toolbar">
              <div
                className="filters"
                role="group"
                aria-label="Filtrar sabores"
              >
                {["Todos", "Da panela", "Grelhados", "Saladas"].map(
                  (category) => (
                    <button
                      key={category}
                      aria-pressed={filter === category}
                      onClick={() => setFilter(category)}
                      className={filter === category ? "active" : ""}
                    >
                      {category === "Todos" && <Utensils size={14} />}
                      {category}
                    </button>
                  ),
                )}
              </div>
              <ExternalLink className="text-button" href={todayLink}>
                Consultar cardápio de hoje <ArrowUpRight size={17} />
              </ExternalLink>
            </div>
            <div className="dish-grid" aria-live="polite" aria-atomic="true">
              {shownDishes.map((dish) => (
                <article className="dish-card" key={dish.id}>
                  <div className="dish-image">
                    <img
                      src={dish.image}
                      alt={`Imagem ilustrativa: ${dish.name}`}
                      width="1536"
                      height="1024"
                      loading="lazy"
                    />
                    <span className="dish-category">
                      <dish.icon size={13} /> {dish.category}
                    </span>
                    <button
                      className="dish-add"
                      aria-label={`Consultar ${dish.name}`}
                      onClick={() => openOrder(dish.name)}
                    >
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                  <div className="dish-copy">
                    <span className="dish-label">{dish.label}</span>
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                    <button
                      className="text-button"
                      onClick={() => openOrder(dish.name)}
                    >
                      Quero esse sabor <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="menu-note">
              <Leaf size={16} />
              <p>
                Nosso cardápio varia a cada dia. Consulte as opções e os valores
                com a equipe. <span>Imagens ilustrativas.</span>
              </p>
            </div>
          </div>
        </section>

        <section
          id="historia"
          className="story-section section-space"
          aria-labelledby="story-title"
        >
          <div className="wrap story-grid">
            <div className="story-art">
              <div className="story-art__frame">
                <span className="eyebrow">RESTAURANTE INDEPENDÊNCIA</span>
                <img
                  src="/images/logo-original.png"
                  alt="Restaurante Independência — desde 1991"
                  width="250"
                  height="223"
                  loading="lazy"
                />
                <span className="story-art__city">VALINHOS · SÃO PAULO</span>
                <div className="story-art__bottom">
                  <span>Uma boa mesa.</span>
                  <span>Boas histórias.</span>
                </div>
              </div>
              <div className="story-years">
                <strong>
                  30<span>+</span>
                </strong>
                <span>ANOS DE HISTÓRIA</span>
              </div>
            </div>
            <div className="story-copy">
              <span className="eyebrow">NOSSA RECEITA É O TEMPO</span>
              <h2 id="story-title">
                Tem coisas que
                <br />a gente guarda.
                <br />
                <em>O tempero é uma delas.</em>
              </h2>
              <p>
                Desde 1991, o Restaurante Independência faz parte da rotina de
                Valinhos. São mais de três décadas de encontros, conversas e
                almoços com aquele gostinho de comida de casa.
              </p>
              <p>
                No buffet, no prato feito ou no marmitex, a nossa história
                continua à mesa, todos os dias, com você.
              </p>
              <div className="story-signature">
                <Heart size={20} strokeWidth={1.3} />
                <span>Da nossa cozinha, com carinho.</span>
              </div>
              <ExternalLink href={business.instagram} className="text-button">
                Acompanhe nossa história <Camera size={17} />
              </ExternalLink>
            </div>
          </div>
        </section>

        <section
          id="marmitex"
          className="takeaway-section"
          aria-labelledby="takeaway-title"
        >
          <div className="wrap takeaway-inner">
            <div className="takeaway-icon">
              <ShoppingBag size={47} strokeWidth={1.1} />
              <span aria-hidden="true">✦</span>
            </div>
            <div className="takeaway-copy">
              <span className="eyebrow">O SEU DIA PEDE PRATICIDADE</span>
              <h2 id="takeaway-title">
                O nosso tempero.
                <br />
                <em>Onde você estiver.</em>
              </h2>
              <p>
                Leve o sabor do Independência com você. Consulte o marmitex do
                dia e combine sua retirada pelo WhatsApp.
              </p>
            </div>
            <div className="takeaway-action">
              <button
                className="button button--gold"
                onClick={() => openOrder()}
              >
                <MessageCircle size={19} /> Pedir meu marmitex{" "}
                <ArrowUpRight size={18} />
              </button>
              <span>Uma conversa, muitas opções de sabor.</span>
            </div>
          </div>
        </section>

        <section
          id="visite"
          className="visit-section section-space"
          aria-labelledby="visit-title"
        >
          <div className="wrap visit-grid">
            <div className="visit-copy">
              <span className="eyebrow">A CASA É SUA</span>
              <h2 id="visit-title">
                Estamos bem aqui.
                <br />
                <em>Pertinho de você.</em>
              </h2>
              <p>Uma pausa gostosa no seu dia, no coração de Valinhos.</p>
              <div className="contact-row">
                <MapPin size={21} />
                <div>
                  <strong>Venha almoçar com a gente</strong>
                  <address>
                    Av. Independência, 114 · Centro
                    <br />
                    Valinhos – SP · CEP 13276-030
                  </address>
                </div>
              </div>
              <div className="contact-row">
                <Clock3 size={21} />
                <div>
                  <strong>É hora do almoço</strong>
                  <span>
                    Almoço até as 14h
                    <br />
                    <span className="subtle">
                      Consulte os dias e horários pelo WhatsApp.
                    </span>
                  </span>
                </div>
              </div>
              <div className="contact-row">
                <Phone size={21} />
                <div>
                  <strong>Vamos conversar?</strong>
                  <a href="tel:+551938696000">{business.phone}</a>
                </div>
              </div>
              <ExternalLink
                href={business.maps}
                className="button button--dark"
              >
                Traçar minha rota <ArrowUpRight size={18} />
              </ExternalLink>
            </div>
            <div className="location-card">
              <div className="location-card__map" aria-hidden="true">
                <span className="map-road road-one" />
                <span className="map-road road-two" />
                <span className="map-road road-three" />
                <span className="map-block block-one" />
                <span className="map-block block-two" />
                <span className="map-block block-three" />
                <span className="map-road-label">AV. INDEPENDÊNCIA</span>
                <span className="map-center">VALINHOS</span>
                <span className="map-pin">
                  <MapPin size={34} fill="currentColor" />
                  <span>Estamos aqui</span>
                </span>
                <span className="map-detail">
                  Representação ilustrativa da localização
                </span>
              </div>
              <div className="location-card__info">
                <div>
                  <span className="eyebrow">SEU PONTO DE ENCONTRO</span>
                  <h3>Restaurante Independência</h3>
                  <p>Av. Independência, 114 · Valinhos</p>
                </div>
                <ExternalLink
                  href={business.maps}
                  className="icon-button"
                  aria-label="Abrir localização no Google Maps"
                >
                  <ArrowUpRight size={23} />
                </ExternalLink>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="wrap faq-grid">
            <div>
              <span className="eyebrow">ANTES DE PUXAR A CADEIRA</span>
              <h2>
                Ficou alguma <em>dúvida?</em>
              </h2>
              <ExternalLink href={todayLink} className="text-button">
                Fale com a gente <MessageCircle size={16} />
              </ExternalLink>
            </div>
            <div className="faq-items">
              <details>
                <summary>
                  Como consulto o cardápio de hoje?
                  <ChevronDown size={19} />
                </summary>
                <p>
                  Nosso cardápio muda diariamente. Chame a equipe pelo WhatsApp
                  (19) 3869-6000 para conhecer os pratos disponíveis e os
                  valores do dia.
                </p>
              </details>
              <details>
                <summary>
                  Vocês têm marmitex para retirada?
                  <ChevronDown size={19} />
                </summary>
                <p>
                  Sim! Você pode consultar as opções e combinar seu marmitex
                  pelo WhatsApp. A equipe confirma os valores, a disponibilidade
                  e o horário de retirada.
                </p>
              </details>
              <details>
                <summary>
                  Posso almoçar no restaurante?
                  <ChevronDown size={19} />
                </summary>
                <p>
                  Sim. Venha à Av. Independência, 114, em Valinhos, para
                  conhecer nosso buffet e as opções de almoço. Consulte os
                  formatos de serviço e os valores com a equipe.
                </p>
              </details>
              <details>
                <summary>
                  Como consultar ingredientes e restrições alimentares?
                  <ChevronDown size={19} />
                </summary>
                <p>
                  Informe sua restrição à equipe antes de pedir. Os ingredientes
                  e os preparos variam conforme o cardápio; confirme diretamente
                  com o restaurante quais opções são adequadas para você.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-top">
          <div className="footer-brand">
            <Brand footer />
            <p>
              Comida de verdade.
              <br />
              Tradição que fica.
            </p>
          </div>
          <div className="footer-links">
            <span className="eyebrow">PUXE UMA CADEIRA</span>
            <a href="#cardapio-do-dia">Cardápio do dia</a>
            <a href="#sabores">Nosso cardápio</a>
            <a href="#historia">Nossa história</a>
            <a href="#visite">Como chegar</a>
          </div>
          <div className="footer-contact">
            <span className="eyebrow">A GENTE SE ENCONTRA AQUI</span>
            <a href="tel:+551938696000">{business.phone}</a>
            <ExternalLink href={business.instagram}>
              <Camera size={15} /> @restauranteindependencia
            </ExternalLink>
            <span>Av. Independência, 114 · Valinhos, SP</span>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} Restaurante Independência.</span>
          <span>
            Desde 1991, à mesa com você. <Heart size={12} />
          </span>
        </div>
      </footer>
      <button
        className="floating-whatsapp"
        aria-label="Consultar cardápio e pedir pelo WhatsApp"
        onClick={() => openOrder()}
      >
        <MessageCircle size={25} />
        <span>Vamos conversar?</span>
      </button>
      {order && (
        <OrderDialog initialDish={order.dish} onClose={() => setOrder(null)} />
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
