import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { useShop } from "@/features/shop/context";
import { EmptyState, ProductCard, pageHead } from "@/features/shop/components";
export const Route = createFileRoute("/favoritos")({ component: Favorites, head: () => pageHead("Seus favoritos") });
function Favorites() { const { favorites } = useShop(); return <div className="page-content"><div className="page-title"><span className="eyebrow">AMOR À PRIMEIRA VISTA</span><h1>Seus favoritos <Heart size={32} /></h1><p>Os looks que ganharam seu coração, todos aqui.</p></div>{favorites.length ? <div className="product-grid">{products.filter(p => favorites.includes(p.id)).map(p => <ProductCard key={p.id} product={p} />)}</div> : <EmptyState title="Seu próximo crush tá na coleção" text="Toque no coração de uma peça para guardar seus looks favoritos." />}</div>; }
