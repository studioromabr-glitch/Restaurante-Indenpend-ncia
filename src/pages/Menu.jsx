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
