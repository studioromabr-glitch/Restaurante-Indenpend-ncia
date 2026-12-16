import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Minus, Plus, X } from "lucide-react";
import { whatsappLink } from "../content";
export default function OrderDialog({
  initialDish,
  initialType = "Marmitex",
  onClose,
}) {
  const dialog = useRef(null);
  const [type, setType] = useState(initialType);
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
            <option>Bebidas</option>
            <option>Informações sobre o cardápio</option>
          </select>
          <label htmlFor="order-quantity">
            {type === "Bebidas"
              ? "Qual a quantidade?"
              : "Para quantas pessoas?"}
          </label>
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
