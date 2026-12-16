import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  UtensilsCrossed,
} from "lucide-react";
import { business } from "./content";
import { publicPages } from "../shared/pages.mjs";
import OrderDialog from "./components/OrderDialog";

export const ExternalLink = ({ children, ...props }) => (
  <a target="_blank" rel="noopener noreferrer" {...props}>
    {children}
  </a>
);
export function Brand() {
  return (
    <a
      href="/"
      className="site-brand"
      aria-label="Restaurante Independência — início"
    >
      <span className="site-brand-image">
        <img src="/images/logo-original.png" width="250" height="223" alt="" />
      </span>
      <span className="site-brand-name">
        Independência<small>RESTAURANTE · DESDE 1991</small>
      </span>
    </a>
  );
}
export function Breadcrumb({ current }) {
  return (
    <nav className="breadcrumb" aria-label="Você está aqui">
      <a href="/">Início</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
export function PageIntro({ label, title, children, aside }) {
  return (
    <div className="page-intro-band">
      <UtensilsCrossed
        className="intro-brand-mark"
        size={240}
        strokeWidth={0.6}
        aria-hidden="true"
      />
      <section className="page-intro shell">
        <Breadcrumb current={label} />
        <div className="page-intro-grid">
          <div>
            <span className="eyebrow">{label}</span>
            <h1>{title}</h1>
            {children && <p>{children}</p>}
          </div>
          {aside && <div className="page-intro-aside">{aside}</div>}
        </div>
      </section>
    </div>
  );
}

export function BrandRibbon() {
  return (
    <div className="brand-ribbon">
      <div className="shell">
        <span>Tempero caseiro</span>
        <UtensilsCrossed size={17} strokeWidth={1.3} aria-hidden="true" />
        <span>Tradição à mesa</span>
        <UtensilsCrossed size={17} strokeWidth={1.3} aria-hidden="true" />
        <span>Desde 1991</span>
        <UtensilsCrossed size={17} strokeWidth={1.3} aria-hidden="true" />
        <span>Feito com carinho</span>
      </div>
    </div>
  );
}

export default function Layout({ path, children, onOrder, order, onClose }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const navigation = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event) => {
      if (
        !navigation.current?.contains(event.target) &&
        !menuButton.current?.contains(event.target)
      )
        setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);
  const openOrder = () => {
    setMenuOpen(false);
    onOrder();
  };
  return (
    <div className="website">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="utility-bar">
        <div className="shell">
          <span>
            <MapPin size={12} /> VALINHOS, SÃO PAULO
          </span>
          <span>COMIDA CASEIRA · TRADIÇÃO DESDE 1991</span>
          <ExternalLink href={business.instagram}>
            <Camera size={13} /> Instagram <ArrowUpRight size={12} />
          </ExternalLink>
        </div>
      </div>
      <header className="site-header">
        <div className="shell site-header-inner">
          <Brand />
          <nav
            ref={navigation}
            id="site-navigation"
            className={`site-navigation ${menuOpen ? "is-open" : ""}`}
            aria-label="Navegação principal"
          >
            {Object.entries(publicPages).map(([url, page]) => (
              <a
                key={url}
                href={url}
                aria-current={path === url ? "page" : undefined}
              >
                {page.label}
              </a>
            ))}
            <button
              className="button button--olive navigation-order"
              onClick={openOrder}
            >
              Fazer um pedido <ArrowUpRight size={16} />
            </button>
          </nav>
          <button
            className="header-order button button--olive"
            aria-label="Fazer um pedido"
            onClick={openOrder}
          >
            <MessageCircle size={17} />
            <span>Fazer um pedido</span>
            <ArrowUpRight size={16} />
          </button>
          <button
            ref={menuButton}
            className="icon-button navigation-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-welcome">
            <div className="footer-original-logo">
              <img
                src="/images/logo-original.png"
                width="250"
                height="223"
                alt="Restaurante Independência — logo original"
              />
            </div>
            <h2>
              Bom te ter
              <br />
              <em>por aqui.</em>
            </h2>
            <p>Desde 1991, fazendo parte do almoço de Valinhos.</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <span className="eyebrow">CONHEÇA A CASA</span>
            {Object.entries(publicPages).map(([url, page]) => (
              <a key={url} href={url}>
                {page.label}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </nav>
          <div className="footer-visit">
            <span className="eyebrow">A GENTE SE ENCONTRA AQUI</span>
            <ExternalLink href={business.maps}>
              <MapPin size={16} />
              <span>
                Av. Independência, 114
                <br />
                Centro · Valinhos – SP
                <br />
                CEP 13276-030
              </span>
            </ExternalLink>
            <a href="tel:+551938696000">
              <Phone size={15} />
              {business.phone}
            </a>
            <span>
              <Clock3 size={15} /> Almoço até as 14h
            </span>
            <ExternalLink href={business.instagram}>
              <Camera size={15} /> @restauranteindependencia
            </ExternalLink>
          </div>
        </div>
        <div className="shell footer-base">
          <span>© {new Date().getFullYear()} Restaurante Independência.</span>
          <span>Comida de verdade. Tradição que fica.</span>
          <a href="/admin">
            Área do restaurante <ArrowUpRight size={12} />
          </a>
        </div>
      </footer>
      <button
        className="floating-whatsapp"
        aria-label="Consultar cardápio e pedir pelo WhatsApp"
        onClick={openOrder}
      >
        <MessageCircle size={24} />
      </button>
      {order && (
        <OrderDialog
          initialDish={order.dish}
          initialType={order.type}
          onClose={onClose}
        />
      )}
    </div>
  );
}

export function NextPage({ eyebrow, title, href, label }) {
  return (
    <section className="next-page shell">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <a className="text-button" href={href}>
        {label}
        <ArrowRight size={19} />
      </a>
    </section>
  );
}
