import React from "react";
import { ArrowUpRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { Breadcrumb, NextPage } from "../Layout";

export default function Marmitex({ onOrder }) {
  return (
    <>
      <div className="takeaway-brand-band">
        <section className="takeaway-page shell">
          <Breadcrumb current="Marmitex" />
          <div className="takeaway-hero">
            <div>
              <span className="eyebrow">O SEU DIA PEDE PRATICIDADE</span>
              <h1>
                Nosso tempero,
                <br />
                <em>no seu dia.</em>
              </h1>
              <p>
                O almoço do Independência também pode ir com você. Escolha entre
                as opções do dia e combine seu marmitex com a nossa equipe.
              </p>
              <div className="takeaway-actions">
                <button
                  className="button button--olive"
                  onClick={() => onOrder()}
                >
                  <MessageCircle size={18} /> Consultar marmitex{" "}
                  <ArrowUpRight size={18} />
                </button>
                <a href="/cardapio" className="text-button">
                  Ver cardápio do dia <ArrowUpRight size={16} />
                </a>
              </div>
              <span className="takeaway-footnote">
                <Check size={15} /> Retirada combinada diretamente com a equipe.
              </span>
            </div>
            <figure>
              <img
                src="/images/frango-grelhado.webp"
                width="1536"
                height="1024"
                alt="Imagem ilustrativa de frango grelhado com arroz, feijão, batatas e salada"
              />
              <figcaption>
                Comida caseira para fazer parte do seu dia. Imagem ilustrativa.
              </figcaption>
            </figure>
          </div>
        </section>
      </div>
      <section className="takeaway-how shell">
        <div>
          <span className="eyebrow">É SIMPLES ASSIM</span>
          <h2>
            Do cardápio
            <br />
            <em>para a sua rotina.</em>
          </h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <div>
              <h3>Veja as opções de hoje.</h3>
              <p>Confira os pratos e os valores na página do cardápio.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Conte o que você gostaria.</h3>
              <p>
                Fale com a equipe pelo WhatsApp e consulte as opções e os
                tamanhos.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Combine sua retirada.</h3>
              <p>
                A equipe confirma a disponibilidade, os valores e o horário para
                buscar.
              </p>
            </div>
          </li>
        </ol>
      </section>
      <section className="takeaway-questions shell">
        <span className="eyebrow">ANTES DE PEDIR</span>
        <div className="faq-items">
          <details>
            <summary>
              O cardápio é o mesmo todos os dias?
              <ChevronDown size={18} />
            </summary>
            <p>
              As opções podem mudar diariamente. Veja a seleção atual em{" "}
              <a href="/cardapio">Cardápio do dia</a> e confirme seu pedido com
              a equipe.
            </p>
          </details>
          <details>
            <summary>
              Posso informar preferências ou restrições alimentares?
              <ChevronDown size={18} />
            </summary>
            <p>
              Sim. Conte suas preferências antes de pedir. A equipe orienta
              sobre ingredientes, preparo e opções adequadas às suas
              necessidades.
            </p>
          </details>
        </div>
      </section>
      <NextPage
        eyebrow="VAMOS COMBINAR?"
        title={
          <>
            Estamos bem aqui, <em>pertinho de você.</em>
          </>
        }
        href="/contato"
        label="Contato e localização"
      />
    </>
  );
}
