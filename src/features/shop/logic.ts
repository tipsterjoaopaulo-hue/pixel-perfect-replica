import { products, type Product } from "@/data/products";

export type BagItem = { productId: string; color: string; size: string; quantity: number };

export const MAX_QUANTITY = 20;
export const MAX_NAME_LENGTH = 60;
export const MAX_NOTE_LENGTH = 300;

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

export function selectionError(product: Product, color: string, size: string): string {
  if (!product.colors.some((c) => c.name === color)) return "Escolha uma cor para continuar.";
  if (product.sizes.length && !product.sizes.includes(size)) return "Escolha um tamanho para continuar.";
  return "";
}

export function formatPrice(price: number | null): string {
  return price === null
    ? "Preço no WhatsApp"
    : price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function mergeItem(items: BagItem[], item: BagItem): BagItem[] {
  const safeItem = { ...item, quantity: clampQuantity(item.quantity) };
  const match = (i: BagItem) =>
    i.productId === safeItem.productId && i.color === safeItem.color && i.size === safeItem.size;
  return items.some(match)
    ? items.map((i) => (match(i) ? { ...i, quantity: clampQuantity(i.quantity + safeItem.quantity) } : i))
    : [...items, safeItem];
}

function singleLine(value: string, maxLength: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function orderMessage(items: BagItem[], name: string, note: string): string {
  const lines = items.map(
    (i, n) =>
      `${n + 1}. ${products.find((p) => p.id === i.productId)?.name ?? i.productId} — Cor: ${i.color} — Tamanho: ${i.size || "a confirmar"} — Qtd: ${clampQuantity(i.quantity)}`,
  );
  const safeName = singleLine(name, MAX_NAME_LENGTH);
  const safeNote = singleLine(note, MAX_NOTE_LENGTH);
  return `Olá, Donna Boutique! Quero fazer um pedido pelo site:\n\n${lines.join("\n")}\n\nNome: ${safeName || "a informar"}${safeNote ? `\nObservação: ${safeNote}` : ""}\n\nPode me confirmar preço, disponibilidade e entrega?`;
}

export function whatsappUrl(number: string, message: string): string | null {
  return /^55\d{10,11}$/.test(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null;
}

export function readBag(raw: string | null): BagItem[] {
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter((i): i is BagItem => {
      if (!i || typeof i !== "object") return false;
      const candidate = i as Partial<BagItem>;
      const p = products.find((p) => p.id === candidate.productId);
      return (
        !!p &&
        typeof candidate.color === "string" &&
        typeof candidate.size === "string" &&
        !selectionError(p, candidate.color, candidate.size) &&
        Number.isInteger(candidate.quantity) &&
        (candidate.quantity as number) > 0
      );
    });
    // Mescla duplicados e limita a quantidade, mesmo se o armazenamento
    // tiver sido editado manualmente no navegador.
    return valid.reduce<BagItem[]>((acc, item) => mergeItem(acc, item), []);
  } catch {
    return [];
  }
}
