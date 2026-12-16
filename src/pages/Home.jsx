import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  CookingPot,
  GlassWater,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { BrandRibbon, ExternalLink } from "../Layout";
import { business } from "../content";

export default function Home({ onOrder }) {
  return (
    <>
      <div className="home-hero-band">
        <section className="home-hero shell">
          <div className="home-hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-rule" /> O SEU RESTAURANTE EM VALINHOS
            </span>
            <h1>
              O sabor que
              <br />
              faz parte da
              <br />
              <em>sua história.</em>
            </h1>
            <p>
              Comida caseira, mesa farta e o carinho de sempre. Há mais de 30
              anos, o nosso tempero faz parte do seu dia.
            </p>
            <div className="home-hero-actions">
              <a className="button button--olive" href="/cardapio">
                Ver cardápio de hoje <ArrowUpRight size={18} />
              </a>
              <a className="text-button" href="/nossa-historia">
                Conheça a casa <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-service-note">
              <span>
                <Clock3 size={15} /> Almoço até as 14h
              </span>
              <span>Buffet · Prato feito · Marmitex</span>
            </div>
          </div>
          <figure className="home-hero-figure">
            <div className="image-overline">
              <span>DA NOSSA COZINHA</span>
              <span>DESDE 1991</span>
            </div>
            <div className="home-photo">
              <img
                src="/images/comida-caseira.webp"
                width="1536"
                height="1024"
                alt="Imagem ilustrativa de comida brasileira com carne de panela, mandioca, arroz e feijão"
                fetchPriority="high"
              />
              <div className="photo-label">
                <span>O SIMPLES, FEITO COM CAPRICHO</span>
                <p>
                  Tem gosto
                  <br />
                  <em>de casa.</em>
                </p>
              </div>
            </div>
            <div className="hero-side-photo">
              <img
                src="/images/salada.webp"
                width="1536"
                height="1024"
                alt="Imagem ilustrativa de salada fresca com legumes"
              />
            </div>
            <figcaption>
              Um convite para a sua pausa favorita do dia.{" "}
              <span>Imagens ilustrativas.</span>
            </figcaption>
          </figure>
        </section>
      </div>
      <BrandRibbon />
      <section className="home-paths shell" aria-labelledby="home-paths-title">
        <div className="home-paths-heading">
          <span className="eyebrow">PUXE UMA CADEIRA</span>
          <h2 id="home-paths-title">
            Escolha como <em>aproveitar.</em>
          </h2>
        </div>
        <div className="path-grid">
          <a href="/cardapio" className="path-card">
            <div>
              <span>01 / CARDÁPIO DO DIA</span>
              <CalendarDays size={22} strokeWidth={1.4} />
            </div>
            <h3>
              O que tem
              <br />
              de bom hoje?
            </h3>
            <p>Os pratos e os preços do dia, sempre pertinho de você.</p>
            <span className="path-card-link">
              Conhecer o cardápio <ArrowUpRight size={20} />
            </span>
          </a>
          <a href="/marmitex" className="path-card">
            <div>
              <span>02 / PARA LEVAR</span>
              <ShoppingBag size={22} strokeWidth={1.4} />
            </div>
            <h3>
              Nosso tempero.
              <br />
              No seu dia.
            </h3>
            <p>Consulte seu marmitex e combine a retirada com a equipe.</p>
            <span className="path-card-link">
              Conhecer o marmitex <ArrowUpRight size={20} />
            </span>
          </a>
          <a href="/nossa-historia" className="path-card">
            <div>
              <span>03 / NOSSA HISTÓRIA</span>
              <CookingPot size={23} strokeWidth={1.4} />
            </div>
            <h3>
              Tradição que
              <br />
              vai à mesa.
            </h3>
            <p>Mais de três décadas de encontros e comida de casa.</p>
            <span className="path-card-link">
              Conhecer nossa história <ArrowUpRight size={20} />
            </span>
          </a>
        </div>
      </section>
      <a className="home-drinks-callout shell" href="/bebidas">
        <GlassWater size={36} strokeWidth={1.2} aria-hidden="true" />
        <div>
          <span className="eyebrow">PARA ACOMPANHAR</span>
          <h2>
            Um brinde <em>à sua pausa.</em>
          </h2>
        </div>
        <span>
          Conheça as bebidas <ArrowUpRight size={20} />
        </span>
      </a>
      <section
        className="home-location shell"
        aria-labelledby="home-location-title"
      >
        <div className="home-location-copy">
          <span className="eyebrow">
            <MapPin size={15} /> NO CORAÇÃO DE VALINHOS
          </span>
          <h2 id="home-location-title">
            O caminho é curto.
            <br />
            <em>A mesa é sua.</em>
          </h2>
          <p>
            Venha fazer uma pausa com gosto de casa. Esperamos você no Centro de
            Valinhos.
          </p>
          <address>
            Av. Independência, 114 · Centro
            <br />
            Valinhos – SP · CEP 13276-030
          </address>
          <span className="location-lunch">
            <Clock3 size={15} /> Almoço até as 14h
          </span>
          <div className="home-location-actions">
            <ExternalLink href={business.maps} className="button button--olive">
              Traçar rota <ArrowUpRight size={18} />
            </ExternalLink>
            <a href="/contato" className="text-button">
              Planeje sua visita <ArrowRight size={17} />
            </a>
          </div>
        </div>
        <div className="home-location-map">
          <iframe
            title="Localização do Restaurante Independência na Av. Independência, 114, Valinhos"
            src={business.mapsEmbed}
            width="720"
            height="500"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <ExternalLink className="map-open-link" href={business.maps}>
            Abrir no Google Maps <ArrowUpRight size={15} />
          </ExternalLink>
        </div>
      </section>
    </>
  );
}
