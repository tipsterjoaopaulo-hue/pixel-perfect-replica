import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ContactLink, ProductCard, pageHead } from "@/features/shop/components";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => pageHead("Seu look de verão tá aqui"),
});

const categoryCards = [
  { name: "Conjuntos", image: "/produtos/conjunto-vibe.svg", alt: "Modelo vestindo o Conjunto Vibe rosa" },
  { name: "Macaquinhos", image: "/produtos/macaquinho-charme.svg", alt: "Modelo vestindo o Macaquinho Charme rosa" },
  { name: "Vestidos", image: "/produtos/vestido-verde-classico.svg", alt: "Modelo vestindo o Vestido Verde Clássico" },
] as const;

function Index() {
  return (
    <div className="home-content">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Coleção de verão · Fortaleza-CE</span>
          <h1>
            Seu look de verão <span>tá aqui.</span>
          </h1>
          <p>
            Conjuntos, macaquinhos e vestidos testados em corpos reais.
            Escolha a peça, a cor e o tamanho — e finalize no WhatsApp.
          </p>
          <div className="hero-actions">
            <Link to="/catalogo" className="button primary">
              Ver coleção <ArrowRight size={18} />
            </Link>
            <span className="hero-note">Preço e disponibilidade confirmados na conversa</span>
          </div>
        </div>
        <div className="hero-media">
          <img
            src="/produtos/conjunto-amarelo-manteiga.svg"
            alt="Modelo vestindo o Conjunto Amarelo Manteiga da Donna Boutique"
          />
          <Link
            to="/peca/$id"
            params={{ id: "conjunto-amarelo-manteiga" }}
            className="hero-caption"
          >
            <strong>Conjunto Amarelo Manteiga</strong>
            <span>Tamanhos 34 ao 38 · ver peça</span>
          </Link>
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Categorias</span>
            <h2>Compre por categoria</h2>
          </div>
          <Link to="/catalogo" className="text-link">
            Ver tudo <ArrowRight size={16} />
          </Link>
        </div>
        <div className="category-grid">
          {categoryCards.map((category) => (
            <Link
              key={category.name}
              to="/catalogo"
              search={{ categoria: category.name }}
              className="category-card"
              aria-label={`Ver ${category.name}`}
            >
              <img src={category.image} alt={category.alt} loading="lazy" />
              <span className="category-label-bar">
                <h3>{category.name}</h3>
                <span>
                  Explorar <ArrowRight size={15} />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="new-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Chegaram agora</span>
            <h2>Novidades</h2>
          </div>
          <Link to="/catalogo" className="text-link">
            Ver todas <ArrowRight size={16} />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="contact-strip">
        <div>
          <h2>Não achou seu tamanho ou sua cor?</h2>
          <p>
            Chama a loja no WhatsApp que a gente confirma o que tem disponível
            e te ajuda a escolher.
          </p>
        </div>
        <ContactLink />
      </section>
    </div>
  );
}
