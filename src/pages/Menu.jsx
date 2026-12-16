import React from "react";
import DailyMenu from "../DailyMenu";
import { PageIntro, NextPage } from "../Layout";
import { todayLink } from "../content";

export default function MenuPage({ onOrder }) {
  return (
    <>
      <PageIntro
        label="Cardápio do dia"
        title={
          <>
            Hoje tem
            <br />
            <em>comida de casa.</em>
          </>
        }
        aside={
          <div className="intro-food-note">
            <img
              src="/images/salada.webp"
              alt="Imagem ilustrativa de salada fresca"
              width="1536"
              height="1024"
            />
            <span>
              VARIEDADE NA MEDIDA DO SEU DIA<small>Imagem ilustrativa.</small>
            </span>
          </div>
        }
      >
        O nosso tempero muda de combinação, mas o carinho é sempre o mesmo.
        Confira os pratos e os preços de hoje.
      </PageIntro>
      <div className="menu-page-content">
        <DailyMenu todayLink={todayLink} onOrder={onOrder} />
      </div>
      <section
        className="kitchen-gallery shell"
        aria-labelledby="kitchen-gallery-title"
      >
        <div>
          <span className="eyebrow">UM POUCO DO NOSSO TEMPERO</span>
          <h2 id="kitchen-gallery-title">
            Comida de verdade.
            <br />
            <em>Do nosso jeito.</em>
          </h2>
        </div>
        <div className="kitchen-gallery-grid">
          {[
            { src: "comida-caseira.webp", label: "Sabor de casa" },
            { src: "frango-grelhado.webp", label: "Grelhados" },
            { src: "salada.webp", label: "Saladas" },
          ].map((photo) => (
            <figure key={photo.src}>
              <img
                src={`/images/${photo.src}`}
                alt={`Imagem ilustrativa: ${photo.label}`}
                width="1536"
                height="1024"
                loading="lazy"
              />
              <figcaption>{photo.label}</figcaption>
            </figure>
          ))}
        </div>
        <p>
          Imagens ilustrativas. Confira as opções disponíveis no cardápio do
          dia.
        </p>
      </section>
      <NextPage
        eyebrow="PREFERE LEVAR COM VOCÊ?"
        title={
          <>
            O almoço também pode <em>acompanhar seu dia.</em>
          </>
        }
        href="/marmitex"
        label="Conheça o marmitex"
      />
    </>
  );
}
