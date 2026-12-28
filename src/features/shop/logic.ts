import { products, type Product } from "@/data/products";
export type BagItem = { productId: string; color: string; size: string; quantity: number };
export function selectionError(product: Product, color: string, size: string): string {
  if (!product.colors.some(c => c.name === color)) return "Escolha uma cor para continuar.";
  if (product.sizes.length && !product.sizes.includes(size)) return "Escolha um tamanho para continuar.";
  return "";
}
export function formatPrice(price: number | null): string {
  return price === null ? "Preço no WhatsApp" : price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
export function mergeItem(items: BagItem[], item: BagItem): BagItem[] {
  const match = (i: BagItem) => i.productId === item.productId && i.color === item.color && i.size === item.size;
  return items.some(match) ? items.map(i => match(i) ? { ...i, quantity: i.quantity + item.quantity } : i) : [...items, item];
}
export function orderMessage(items: BagItem[], name: string, note: string): string {
  const lines = items.map((i, n) => `${n + 1}. ${products.find(p => p.id === i.productId)?.name ?? i.productId} — Cor: ${i.color} — Tamanho: ${i.size || "a confirmar"} — Qtd: ${i.quantity}`);
  return `Olá, Donna Boutique! Quero fazer um pedido pelo site:\n\n${lines.join("\n")}\n\nNome: ${name.trim() || "a informar"}${note.trim() ? `\nObservação: ${note.trim()}` : ""}\n\nPode me confirmar preço, disponibilidade e entrega?`;
}
export function whatsappUrl(number: string, message: string): string | null {
  return /^55\d{10,11}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}
export function readBag(raw: string | null): BagItem[] {
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((i): i is BagItem => {
      if (!i || typeof i !== "object") return false;
      const p = products.find(p => p.id === i.productId);
      return !!p && typeof i.color === "string" && typeof i.size === "string" && !selectionError(p, i.color, i.size) && Number.isInteger(i.quantity) && i.quantity > 0;
    });
  } catch { return []; }
}
