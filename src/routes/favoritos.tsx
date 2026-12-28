import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/data/products";
import { useShop } from "@/features/shop/context";
import { EmptyState, ProductCard, pageHead } from "@/features/shop/components";

export const Route = createFileRoute("/favoritos")({
  component: Favorites,
  head: () => pageHead("Favoritos"),
});

function Favorites() {
  const { favorites, ready } = useShop();
  const saved = products.filter((p) => favorites.includes(p.id));
  return (
    <div className="page-content">
      <div className="page-title">
        <span className="eyebrow">Sua seleção</span>
        <h1>Favoritos</h1>
        <p>As peças que você guardou para olhar com calma.</p>
      </div>
      {!ready ? null : saved.length ? (
        <div className="product-grid">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhum favorito ainda"
          text="Toque no coração de uma peça para guardá-la aqui."
        />
      )}
    </div>
  );
}
