import React from "react";
import {
  ArrowDown,
  ArrowUpRight,
  GlassWater,
  MessageCircle,
} from "lucide-react";
import { Breadcrumb, NextPage } from "../Layout";
import DailyMenu from "../DailyMenu";
import { whatsappLink } from "../content";

export default function Drinks({ onOrder }) {
  return (
    <>
      <div className="drinks-hero-band">
        <section className="shell drinks-page">
          <Breadcrumb current="Bebidas" />
          <div className="drinks-hero">
            <div>
              <span className="eyebrow">
                <GlassWater size={15} /> PARA ACOMPANHAR SEU ALMOÇO
              </span>
              <h1>
                Uma boa pausa.
                <br />
                <em>Um bom brinde.</em>
              </h1>
              <p>
                O nosso tempero pede uma boa companhia. Escolha o que combina
                com a sua pausa e aproveite cada momento à mesa.
              </p>
              <div className="drinks-hero-actions">
                <button
                  className="button button--olive"
                  onClick={() => onOrder("", "Bebidas")}
                >
                  <MessageCircle size={18} /> Consultar bebidas{" "}
                  <ArrowUpRight size={17} />
                </button>
                <a className="text-button" href="#bebidas-do-dia">
                  Ver opções <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <figure>
              <img
                src="/images/bebidas.webp"
                width="1536"
                height="1024"
                alt="Imagem ilustrativa de suco de laranja e água em uma mesa de almoço"
                fetchPriority="high"
              />
              <figcaption>
                Um complemento para a sua pausa favorita.{" "}
                <span>Imagem ilustrativa.</span>
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
      <div className="menu-page-content drinks-menu-content">
        <DailyMenu
          drinksOnly
          todayLink={whatsappLink(
            "Olá! Gostaria de consultar as bebidas, os valores e a disponibilidade de hoje no Restaurante Independência.",
          )}
          onOrder={onOrder}
        />
      </div>
      <NextPage
        eyebrow="E PARA COMER?"
        title={
          <>
            O nosso tempero <em>espera por você.</em>
          </>
        }
        href="/cardapio"
        label="Ver cardápio do dia"
      />
    </>
  );
}
