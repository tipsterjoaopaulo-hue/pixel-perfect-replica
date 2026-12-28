import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Heart, Home, LayoutGrid, MessageCircle, Search, ShoppingBag } from "lucide-react";
import { useState, type ReactNode } from "react";
import { type Product } from "@/data/products";
import { INSTAGRAM_LINK, WHATSAPP_FALLBACK_LINK } from "@/config/store";
import { useShop } from "./context";
import { formatPrice } from "./logic";

export function Brand() {
  return (
    <span className="brand">
      <span>DONNA<em>.</em></span>
      <small>BOUTIQUE</small>
    </span>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { bag, ready } = useShop();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const count = bag.reduce((n, i) => n + i.quantity, 0);
  const links = [
    { to: "/", label: "Início", Icon: Home },
    { to: "/catalogo", label: "Catálogo", Icon: LayoutGrid },
    { to: "/favoritos", label: "Favoritos", Icon: Heart },
    { to: "/sacola", label: "Sacola", Icon: ShoppingBag },
  ] as const;
  return (
    <>
      <div className="topbar">Fortaleza-CE · Peças testadas em corpos reais · Pedido pelo WhatsApp</div>
      <header className="header">
        <div className="header-inner">
          <Link to="/" aria-label="Donna Boutique — Início"><Brand /></Link>
          <nav className="desktop-nav" aria-label="Menu principal">
            {links.slice(0, 3).map((l) => (
              <Link key={l.to} to={l.to} className={path === l.to ? "active" : ""}>{l.label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link to="/catalogo" aria-label="Buscar peças" className="icon-button"><Search size={21} /></Link>
            <Link to="/sacola" aria-label={`Sacola, ${count} peças`} className="icon-button bag-icon">
              <ShoppingBag size={21} />
              {count > 0 && <span className="counter">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
      <main data-testid={ready ? "shop-ready" : "shop-loading"}>{children}</main>
      <footer className="footer">
        <div className="footer-inner">
          <Link to="/" aria-label="Donna Boutique — Início"><Brand /></Link>
          <div className="footer-links">
            <Link to="/catalogo">Catálogo</Link>
            <Link to="/favoritos">Favoritos</Link>
            <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer">Instagram @donnaboutiqueav</a>
            <span>Fortaleza-CE</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Donna Boutique — moda feminina</span>
          <span>Escolha no site, confirme preço e entrega no WhatsApp.</span>
        </div>
      </footer>
      <nav className="mobile-nav" aria-label="Navegação inferior">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className={path === l.to ? "active" : ""}>
            <span className="mobile-icon">
              <l.Icon size={21} />
              {l.to === "/sacola" && count > 0 && <b className="counter">{count}</b>}
            </span>
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}

export function Placeholder({ product, large = false }: { product: Product; large?: boolean }) {
  const [failed, setFailed] = useState(false);
  const image = product.images[0];
  if (image && !failed) {
    return (
      <img
        className="product-photo"
        src={image}
        alt={product.name}
        loading={large ? "eager" : "lazy"}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div className="product-art" role="img" aria-label={`Foto de ${product.name} em breve`}>
      <span className="art-product-name">{product.name}</span>
      <span className="photo-label">Foto em breve</span>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { favorites, toggleFavorite } = useShop();
  const saved = favorites.includes(product.id);
  return (
    <article className="product-card">
      <div className="product-card-image">
        <Link to="/peca/$id" params={{ id: product.id }} aria-label={`Ver ${product.name}`}>
          <Placeholder product={product} />
        </Link>
        {product.isNew && <span className="badge-new">Novo</span>}
        <button
          className={`favorite-button ${saved ? "saved" : ""}`}
          aria-label={`${saved ? "Remover" : "Adicionar"} ${product.name} ${saved ? "dos" : "aos"} favoritos`}
          aria-pressed={saved}
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-card-info">
        <span className="category-label">{product.category}</span>
        <h3>
          <Link to="/peca/$id" params={{ id: product.id }}>{product.name}</Link>
        </h3>
        <div className="swatches">
          {product.colors.map((c) => (
            <span key={c.name} style={{ background: c.hex }} title={c.name} />
          ))}
        </div>
        <span className="price-label">
          {formatPrice(product.price)}
          {product.price === null && <MessageCircle size={13} />}
        </span>
      </div>
    </article>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to="/catalogo" className="button primary">Explorar coleção <ArrowRight size={17} /></Link>
    </div>
  );
}

export function ContactLink() {
  return (
    <a className="contact-link" href={WHATSAPP_FALLBACK_LINK} target="_blank" rel="noreferrer">
      <MessageCircle size={18} /> Falar com a loja
    </a>
  );
}

export function pageHead(
  title: string,
  description = "Escolha peças da Donna Boutique, em Fortaleza-CE, e prepare seu pedido pelo WhatsApp.",
) {
  return {
    meta: [
      { title: `${title} | Donna Boutique` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Donna Boutique` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
