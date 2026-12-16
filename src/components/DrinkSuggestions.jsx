import React from "react";
import { ArrowUpRight, Beer, CupSoda, GlassWater, Citrus } from "lucide-react";

const options = [
  {
    name: "Água mineral",
    description: "Com ou sem gás. Consulte as opções.",
    icon: GlassWater,
  },
  {
    name: "Refrigerantes",
    description: "Consulte as marcas, versões e tamanhos.",
    icon: CupSoda,
  },
  {
    name: "Sucos",
    description: "Consulte os sabores e as opções de preparo.",
    icon: Citrus,
  },
  {
    name: "Cervejas",
    description: "Consulte os rótulos e tamanhos disponíveis.",
    icon: Beer,
  },
];

export default function DrinkSuggestions({ onOrder }) {
  return (
    <div className="drink-suggestions">
      <p className="drinks-consult-note">
        Opções iniciais sob consulta. Confirme a disponibilidade e os valores
        com a nossa equipe.
      </p>
      <div className="drink-suggestions-grid">
        {options.map(({ name, description, icon: Icon }) => (
          <article className="drink-suggestion" key={name}>
            <Icon size={30} strokeWidth={1.2} aria-hidden="true" />
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
            <div className="drink-suggestion-action">
              <strong>Valor sob consulta</strong>
              <button
                className="text-button"
                onClick={() => onOrder(name, "Bebidas")}
                aria-label={`Consultar ${name}`}
              >
                Consultar <ArrowUpRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
