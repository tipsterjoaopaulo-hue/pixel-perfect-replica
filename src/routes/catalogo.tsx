import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { products, categories } from "@/data/products";
import { ProductCard, pageHead } from "@/features/shop/components";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Filters = { q?: string; categoria?: string; cor?: string; tamanho?: string; ordem?: string };

const allColors = [...new Set(products.flatMap((p) => p.colors.map((c) => c.name)))];
const allSizes = [...new Set(products.flatMap((p) => p.sizes)), "A confirmar"];

function pick(value: unknown, allowed: string[]): string | undefined {
  return typeof value === "string" && allowed.includes(value) ? value : undefined;
}

export const Route = createFileRoute("/catalogo")({
  validateSearch: (s: Record<string, unknown>): Filters => ({
    ...(typeof s["q"] === "string" && s["q"].trim() ? { q: s["q"].slice(0, 60) } : {}),
    ...(pick(s["categoria"], [...categories]) ? { categoria: pick(s["categoria"], [...categories]) } : {}),
    ...(pick(s["cor"], allColors) ? { cor: pick(s["cor"], allColors) } : {}),
    ...(pick(s["tamanho"], allSizes) ? { tamanho: pick(s["tamanho"], allSizes) } : {}),
    ...(pick(s["ordem"], ["novidades", "nome"]) ? { ordem: pick(s["ordem"], ["novidades", "nome"]) } : {}),
  }),
  component: Catalog,
  head: () => pageHead("Coleção de verão"),
});

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <Select value={value || "all"} onValueChange={(v) => onChange(v === "all" ? "" : v)}>
      <SelectTrigger aria-label={label} className="filter-select">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">{label}</SelectItem>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function normalize(value: string): string {
  return value
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Catalog() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (key: keyof Filters, value: string) => {
    void navigate({ to: ".", search: (prev) => ({ ...prev, [key]: value || undefined }), replace: true });
  };
  const filtered = products
    .filter(
      (p) =>
        (!filters.categoria || p.category === filters.categoria) &&
        (!filters.q || normalize(p.name).includes(normalize(filters.q))) &&
        (!filters.cor || p.colors.some((c) => c.name === filters.cor)) &&
        (!filters.tamanho ||
          (filters.tamanho === "A confirmar" ? p.sizes.length === 0 : p.sizes.includes(filters.tamanho))),
    )
    .sort((a, b) =>
      filters.ordem === "nome"
        ? a.name.localeCompare(b.name, "pt-BR")
        : Number(b.isNew) - Number(a.isNew),
    );

  return (
    <div className="page-content">
      <div className="page-title">
        <span className="eyebrow">Catálogo</span>
        <h1>Coleção de verão</h1>
        <p>Escolha a peça, a cor e o tamanho. O preço a gente confirma no WhatsApp.</p>
      </div>
      <div className="catalog-toolbar">
        <div className="search-field">
          <Search size={18} />
          <input
            aria-label="Buscar peça por nome"
            placeholder="Buscar peça..."
            maxLength={60}
            value={filters.q ?? ""}
            onChange={(e) => set("q", e.target.value)}
          />
        </div>
        <div className="filter-row">
          <FilterSelect label="Todas as cores" value={filters.cor ?? ""} options={allColors} onChange={(v) => set("cor", v)} />
          <FilterSelect label="Todos os tamanhos" value={filters.tamanho ?? ""} options={allSizes} onChange={(v) => set("tamanho", v)} />
          <Select value={filters.ordem === "nome" ? "nome" : "novidades"} onValueChange={(v) => set("ordem", v)}>
            <SelectTrigger aria-label="Ordenar peças" className="filter-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="novidades">Novidades</SelectItem>
              <SelectItem value="nome">Nome: A–Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="category-tabs">
        <button className={!filters.categoria ? "selected" : ""} onClick={() => set("categoria", "")}>
          Tudo
        </button>
        {categories.map((c) => (
          <button key={c} className={filters.categoria === c ? "selected" : ""} onClick={() => set("categoria", c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="results-info">
        <span>
          {filtered.length} {filtered.length === 1 ? "peça" : "peças"}
        </span>
        {Object.values(filters).some(Boolean) && (
          <button onClick={() => { void navigate({ to: ".", search: {}, replace: true }); }}>
            Limpar filtros <X size={14} />
          </button>
        )}
      </div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Nenhuma peça por aqui</h2>
          <p>Tente outro nome ou limpe os filtros.</p>
        </div>
      )}
    </div>
  );
}
