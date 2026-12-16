import React from "react";
import { Heart } from "lucide-react";
import { PageIntro, NextPage } from "../Layout";

export default function Story() {
  return (
    <>
      <PageIntro
        label="Nossa história"
        title={
          <>
            Uma boa mesa
            <br />
            <em>atravessa o tempo.</em>
          </>
        }
      >
        Algumas coisas a gente guarda com carinho. O tempero de casa é uma
        delas.
      </PageIntro>
      <section className="story-editorial shell">
        <div className="story-brand-panel">
          <span className="eyebrow">VALINHOS · SÃO PAULO</span>
          <img
            src="/images/logo-original.png"
            width="250"
            height="223"
            alt="Logo original do Restaurante Independência, desde 1991"
          />
          <div>
            <span>Uma boa mesa.</span>
            <span>Boas histórias.</span>
          </div>
        </div>
        <div className="story-editorial-copy">
          <span className="eyebrow">À MESA COM VOCÊ DESDE 1991</span>
          <h2>
            O tempo passa.
            <br />
            <em>O carinho fica.</em>
          </h2>
          <p>
            Desde 1991, o Restaurante Independência faz parte da rotina de
            Valinhos. São mais de três décadas de encontros, conversas e almoços
            com aquele gostinho de comida de casa.
          </p>
          <p>
            No buffet, no prato feito ou no marmitex, a nossa história continua
            à mesa com você. Da pausa no trabalho ao almoço para levar, tem
            sempre um jeito de deixar o dia mais gostoso.
          </p>
          <div className="story-signature">
            <Heart size={23} strokeWidth={1.3} />
            <span>Da nossa cozinha, com carinho.</span>
          </div>
        </div>
      </section>
      <section
        className="story-facts shell"
        aria-label="A identidade da nossa casa"
      >
        <div>
          <span className="eyebrow">NOSSO COMEÇO</span>
          <strong>1991</strong>
          <p>O ano que faz parte da nossa marca.</p>
        </div>
        <div>
          <span className="eyebrow">NOSSA CIDADE</span>
          <strong>Valinhos</strong>
          <p>O lugar onde a nossa história acontece.</p>
        </div>
        <div>
          <span className="eyebrow">NOSSO JEITO</span>
          <strong>Comida caseira</strong>
          <p>O tempero que faz você se sentir em casa.</p>
        </div>
      </section>
      <NextPage
        eyebrow="A HISTÓRIA CONTINUA"
        title={
          <>
            E o próximo almoço pode ser <em>com você.</em>
          </>
        }
        href="/cardapio"
        label="Ver cardápio do dia"
      />
    </>
  );
}
