import { describe, expect, it } from "vitest";
import { products, type Product } from "@/data/products";
import {
  MAX_QUANTITY,
  clampQuantity,
  formatPrice,
  mergeItem,
  orderMessage,
  readBag,
  selectionError,
  whatsappUrl,
} from "@/features/shop/logic";

const product = products[0]!;
const item = { productId: product.id, color: "Rosa", size: "", quantity: 1 };

describe("Regras da Donna Boutique", () => {
  it("exige cor antes de continuar", () =>
    expect(selectionError(product, "", "")).toBe("Escolha uma cor para continuar."));

  it("exige tamanho apenas quando há tamanhos informados", () => {
    const sized: Product = { ...product, sizes: ["34", "36", "38"] };
    expect(selectionError(sized, "Rosa", "")).toBe("Escolha um tamanho para continuar.");
    expect(selectionError(sized, "Rosa", "36")).toBe("");
    expect(selectionError(product, "Rosa", "")).toBe("");
  });

  it("não inventa preços e formata valores reais", () => {
    expect(formatPrice(null)).toBe("Preço no WhatsApp");
    expect(formatPrice(100)).toContain("100,00");
  });

  it("soma quantidades apenas para a mesma peça, cor e tamanho", () => {
    expect(mergeItem([item], item)[0]?.quantity).toBe(2);
    expect(mergeItem([item], { ...item, color: "Azul" })).toHaveLength(2);
  });

  it("limita a quantidade por peça", () => {
    expect(clampQuantity(999)).toBe(MAX_QUANTITY);
    expect(clampQuantity(0)).toBe(1);
    expect(mergeItem([{ ...item, quantity: MAX_QUANTITY }], item)[0]?.quantity).toBe(MAX_QUANTITY);
  });

  it("mantém o formato do pedido sem observação vazia", () => {
    expect(orderMessage([item], "Ana", "")).toBe(
      "Olá, Donna Boutique! Quero fazer um pedido pelo site:\n\n1. Conjunto Vibe — Cor: Rosa — Tamanho: a confirmar — Qtd: 1\n\nNome: Ana\n\nPode me confirmar preço, disponibilidade e entrega?",
    );
  });

  it("não deixa nome e observação quebrarem o formato da mensagem", () => {
    const message = orderMessage([item], "Ana\n2. Peça falsa", "linha um\nlinha dois");
    expect(message).toContain("Nome: Ana 2. Peça falsa");
    expect(message).toContain("Observação: linha um linha dois");
    expect(message.split("\n").filter((l) => l.startsWith("2."))).toHaveLength(0);
  });

  it("codifica a mensagem só com um número configurado", () => {
    expect(whatsappUrl("", "Olá!")).toBeNull();
    expect(whatsappUrl("5585999999999", "Olá!")).toBe("https://wa.me/5585999999999?text=Ol%C3%A1!");
    expect(whatsappUrl("85999999999", "Olá!")).toBeNull();
  });

  it("recupera sacola válida e ignora armazenamento inválido", () => {
    expect(readBag(JSON.stringify([item]))).toEqual([item]);
    expect(readBag("{")).toEqual([]);
    expect(readBag(JSON.stringify([{ ...item, quantity: -1 }]))).toEqual([]);
    expect(readBag(JSON.stringify([{ ...item, quantity: 9999 }]))[0]?.quantity).toBe(MAX_QUANTITY);
    expect(readBag(JSON.stringify([item, item]))).toHaveLength(1);
  });
});
