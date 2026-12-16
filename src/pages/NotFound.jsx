import React from "react";
import { ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <section className="not-found shell">
      <span className="eyebrow">PÁGINA NÃO ENCONTRADA · 404</span>
      <h1>
        Essa mesa
        <br />
        <em>não está por aqui.</em>
      </h1>
      <p>
        Mas ainda tem muito sabor para conhecer. Volte ao início ou confira o
        cardápio de hoje.
      </p>
      <div>
        <a href="/" className="button button--olive">
          Voltar ao início <ArrowRight size={17} />
        </a>
        <a href="/cardapio" className="text-button">
          Ver cardápio do dia <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
