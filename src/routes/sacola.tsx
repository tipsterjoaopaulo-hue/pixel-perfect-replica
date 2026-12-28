import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { WHATSAPP_NUMBER } from "@/config/store";
import { useShop } from "@/features/shop/context";
import { EmptyState, Placeholder, pageHead } from "@/features/shop/components";
import {
  MAX_NAME_LENGTH,
  MAX_NOTE_LENGTH,
  MAX_QUANTITY,
  formatPrice,
  orderMessage,
  whatsappUrl,
} from "@/features/shop/logic";

export const Route = createFileRoute("/sacola")({
  component: Bag,
  head: () => pageHead("Sua sacola"),
});

function Bag() {
  const { bag, update, remove, ready } = useShop();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const message = orderMessage(bag, name, note);
  const known = bag.filter((i) => products.find((p) => p.id === i.productId)?.price !== null);
  const subtotal = bag.reduce(
    (sum, i) => sum + (products.find((p) => p.id === i.productId)?.price ?? 0) * i.quantity,
    0,
  );

  function send() {
    if (!name.trim()) {
      setNotice("Informe seu nome para preparar o pedido.");
      return;
    }
    const url = whatsappUrl(WHATSAPP_NUMBER, message);
    if (url) {
      setNotice("");
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setNotice("O número da loja ainda será configurado. Confira a prévia abaixo: seu pedido não foi enviado.");
    }
  }

  return (
    <div className="page-content">
      <div className="page-title">
        <span className="eyebrow">Pedido</span>
        <h1>Sua sacola</h1>
        <p>
          {bag.length
            ? "Confira as peças e prepare o pedido para enviar no WhatsApp."
            : "Sua sacola está vazia por enquanto."}
        </p>
      </div>
      {!ready ? null : !bag.length ? (
        <EmptyState
          title="Nada por aqui ainda"
          text="Escolha uma peça, selecione a cor e adicione à sacola."
        />
      ) : (
        <div className="bag-layout">
          <div className="bag-list">
            {bag.map((item, index) => {
              const p = products.find((p) => p.id === item.productId);
              if (!p) return null;
              return (
                <article className="bag-item" key={`${item.productId}-${item.color}-${item.size}`}>
                  <Link to="/peca/$id" params={{ id: p.id }} className="bag-photo">
                    <Placeholder product={p} />
                  </Link>
                  <div className="bag-item-info">
                    <Link to="/peca/$id" params={{ id: p.id }}>
                      <h2>{p.name}</h2>
                    </Link>
                    <p>Cor: {item.color}</p>
                    <p>Tamanho: {item.size || "a confirmar"}</p>
                    <span className="price-label">{formatPrice(p.price)}</span>
                    <div className="quantity">
                      <button
                        aria-label={`Diminuir quantidade de ${p.name}`}
                        disabled={item.quantity <= 1}
                        onClick={() => update(index, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        aria-label={`Aumentar quantidade de ${p.name}`}
                        disabled={item.quantity >= MAX_QUANTITY}
                        onClick={() => update(index, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    {p.price !== null && <small>Subtotal: {formatPrice(p.price * item.quantity)}</small>}
                  </div>
                  <button
                    className="icon-button remove-button"
                    aria-label={`Remover ${p.name} da sacola`}
                    onClick={() => remove(index)}
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              );
            })}
            <Link to="/catalogo" className="text-link">
              <ArrowLeft size={15} /> Continuar escolhendo
            </Link>
          </div>
          <div className="bag-summary">
            <h2>Preparar pedido</h2>
            <p>Preço, disponibilidade e entrega são confirmados com a loja na conversa.</p>
            <label htmlFor="customer-name">
              Seu nome <span>*</span>
            </label>
            <input
              id="customer-name"
              placeholder="Como podemos te chamar?"
              value={name}
              maxLength={MAX_NAME_LENGTH}
              onChange={(e) => {
                setName(e.target.value);
                setNotice("");
              }}
              autoComplete="name"
            />
            <label htmlFor="customer-note">
              Observação <span>(opcional)</span>
            </label>
            <textarea
              id="customer-note"
              placeholder="Alguma preferência de cor, tamanho ou entrega?"
              value={note}
              maxLength={MAX_NOTE_LENGTH}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
            />
            {known.length > 0 && (
              <div className="subtotal">
                <span>{known.length === bag.length ? "Subtotal" : "Subtotal das peças com preço"}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
            )}
            <div className="order-preview">
              <h3>Prévia da mensagem</h3>
              <pre>{message}</pre>
            </div>
            {notice && (
              <p className="notice" role="alert">
                {notice}
              </p>
            )}
            <button className="button whatsapp full" onClick={send}>
              <MessageCircle size={20} /> Enviar pedido no WhatsApp
            </button>
            <small>O pedido só é confirmado na conversa com a loja.</small>
          </div>
        </div>
      )}
    </div>
  );
}
