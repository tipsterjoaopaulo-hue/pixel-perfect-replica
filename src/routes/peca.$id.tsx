import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Heart, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { WHATSAPP_NUMBER } from "@/config/store";
import { Placeholder, pageHead } from "@/features/shop/components";
import { useShop } from "@/features/shop/context";
import {
  MAX_QUANTITY,
  clampQuantity,
  formatPrice,
  orderMessage,
  selectionError,
  whatsappUrl,
} from "@/features/shop/logic";

export const Route = createFileRoute("/peca/$id")({
  loader: ({ params }) => {
    const p = products.find((p) => p.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  component: ProductPage,
  head: ({ loaderData }) => pageHead(loaderData?.name ?? "Peça não encontrada"),
  notFoundComponent: () => (
    <div className="empty-state">
      <h1>Essa peça não foi encontrada</h1>
      <Link to="/catalogo" className="button primary">Ver coleção</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="empty-state">
      <h1>Não foi possível abrir esta peça</h1>
      <Link to="/catalogo" className="button primary">Voltar à coleção</Link>
    </div>
  ),
});

function ProductPage() {
  const p = Route.useLoaderData();
  const { add, favorites, toggleFavorite } = useShop();
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [preview, setPreview] = useState("");
  const [image, setImage] = useState(0);
  const item = { productId: p.id, color, size, quantity: clampQuantity(quantity) };

  function act(send: boolean) {
    const warning = selectionError(p, color, size);
    setError(warning);
    if (warning) return;
    if (!send) {
      add(item);
      setAdded(true);
      return;
    }
    const message = orderMessage([item], "", "");
    const url = whatsappUrl(WHATSAPP_NUMBER, message);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    else setPreview(message);
  }

  return (
    <div className="page-content product-page">
      <Link to="/catalogo" className="back-link">
        <ArrowLeft size={16} /> Voltar à coleção
      </Link>
      <div className="product-detail">
        <div className="gallery">
          <div className="detail-image">
            <Placeholder key={`${p.id}-${image}`} product={{ ...p, images: p.images.slice(image) }} large />
            {p.isNew && <span className="badge-new">Novo</span>}
          </div>
          {p.images.length > 1 && (
            <div className="gallery-dots">
              {p.images.map((_, n) => (
                <button
                  key={n}
                  aria-label={`Ver foto ${n + 1}`}
                  aria-pressed={image === n}
                  className={image === n ? "selected" : ""}
                  onClick={() => setImage(n)}
                />
              ))}
            </div>
          )}
        </div>
        <div className="detail-info">
          <span className="eyebrow">{p.category}</span>
          <div className="detail-title">
            <h1>{p.name}</h1>
            <button
              className="icon-button"
              aria-label={favorites.includes(p.id) ? "Remover dos favoritos" : "Favoritar peça"}
              aria-pressed={favorites.includes(p.id)}
              onClick={() => toggleFavorite(p.id)}
            >
              <Heart fill={favorites.includes(p.id) ? "currentColor" : "none"} />
            </button>
          </div>
          <p className="description">{p.description}</p>
          <div className="detail-price">{formatPrice(p.price)}</div>
          <fieldset>
            <legend>
              Cor <span>{color || "Escolha a sua"}</span>
            </legend>
            <div className="color-options">
              {p.colors.map((c) => (
                <button
                  key={c.name}
                  className={color === c.name ? "selected" : ""}
                  style={{ background: c.hex }}
                  aria-label={`Cor ${c.name}`}
                  aria-pressed={color === c.name}
                  onClick={() => {
                    setColor(c.name);
                    setAdded(false);
                    setError("");
                  }}
                >
                  {color === c.name && <Check size={18} />}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Tamanho</legend>
            {p.sizes.length ? (
              <div className="size-options">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    className={size === s ? "selected" : ""}
                    aria-pressed={size === s}
                    onClick={() => {
                      setSize(s);
                      setAdded(false);
                      setError("");
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              <p className="confirm-size">Tamanho a confirmar no WhatsApp</p>
            )}
          </fieldset>
          <div className="quantity-row">
            <span>Quantidade</span>
            <div className="quantity">
              <button
                aria-label="Diminuir quantidade"
                disabled={quantity <= 1}
                onClick={() => {
                  setQuantity((n) => clampQuantity(n - 1));
                  setAdded(false);
                }}
              >
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Aumentar quantidade"
                disabled={quantity >= MAX_QUANTITY}
                onClick={() => {
                  setQuantity((n) => clampQuantity(n + 1));
                  setAdded(false);
                }}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          {error && (
            <p className="notice error" role="alert">
              {error}
            </p>
          )}
          <button className="button whatsapp full" onClick={() => act(true)}>
            <MessageCircle size={20} /> Pedir no WhatsApp
          </button>
          <button className="button outline full" onClick={() => act(false)}>
            <ShoppingBag size={18} /> Adicionar à sacola
          </button>
          {added && (
            <div className="notice" role="status">
              Peça adicionada à sacola. <Link to="/sacola">Ver sacola</Link>
            </div>
          )}
          <p className="detail-footnote">Peças testadas em corpos reais · Fortaleza-CE</p>
          {preview && (
            <div className="order-preview">
              <h2>Prévia do pedido</h2>
              <p className="notice" role="status">
                O número da loja ainda será configurado. Por enquanto, seu pedido não foi enviado.
              </p>
              <pre>{preview}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
