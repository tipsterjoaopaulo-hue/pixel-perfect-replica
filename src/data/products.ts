export type Category = "Conjuntos" | "Macaquinhos" | "Vestidos";
export type ProductColor = { name: string; hex: string };
export type Product = {
  id: string; name: string; category: Category; description: string;
  colors: ProductColor[]; sizes: string[]; images: string[];
  price: number | null; tone: "pink" | "yellow" | "blue"; isNew: boolean;
};
const rosa = { name: "Rosa", hex: "#EC1C7C" };
const amarelo = { name: "Amarelo manteiga", hex: "#FFD94D" };
const azul = { name: "Azul", hex: "#35B6E8" };
const branco = { name: "Branco", hex: "#FFFFFF" };
const vermelho = { name: "Vermelho", hex: "#E74545" };
const bebe = { name: "Rosa bebê", hex: "#F6B6CF" };
const verde = { name: "Verde", hex: "#48A978" };
// DADOS DE EXEMPLO: confirme nomes, cores e descrições antes de publicar.
// price: null = "Preço no WhatsApp". Preencha em reais (ex.: 129.90) somente com preço real.
// images: [] = espaço ilustrativo. Insira URLs das fotos reais: images: ["/foto.jpg", "https://..."]
// sizes: [] = tamanho a confirmar. Informe somente tamanhos reais, como ["34", "36", "38"].
// isNew controla o adesivo NOVO, sem alegações sobre estoque ou popularidade.
export const products: Product[] = [
  { id: "conjunto-vibe", name: "Conjunto Vibe", category: "Conjuntos", description: "Um conjunto para entrar no clima do verão. Escolha sua cor e monte seu look.", colors: [rosa, amarelo, azul], sizes: [], images: [], price: null, tone: "pink", isNew: true },
  { id: "macaquinho-fresh", name: "Macaquinho Fresh", category: "Macaquinhos", description: "Uma peça só, muitas possibilidades para o seu look de verão.", colors: [azul, rosa, branco], sizes: [], images: [], price: null, tone: "blue", isNew: true },
  { id: "vestido-amarracao", name: "Vestido Amarração", category: "Vestidos", description: "O detalhe da amarração dá um toque especial ao seu look.", colors: [amarelo, rosa, verde], sizes: [], images: [], price: null, tone: "yellow", isNew: true },
  { id: "conjunto-chifon", name: "Conjunto Chifon", category: "Conjuntos", description: "Amarelo manteiga para deixar seu verão ainda mais colorido.", colors: [amarelo], sizes: [], images: [], price: null, tone: "blue", isNew: true },
  { id: "conjunto-lancamento", name: "Conjunto Lançamento", category: "Conjuntos", description: "Escolha entre vermelho, branco e rosa bebê para compor seu look.", colors: [vermelho, branco, bebe], sizes: [], images: [], price: null, tone: "pink", isNew: false },
  { id: "macaquinho-2-em-1", name: "Macaquinho 2 em 1", category: "Macaquinhos", description: "Descubra os detalhes desta peça com a Donna pelo WhatsApp.", colors: [rosa, azul], sizes: [], images: [], price: null, tone: "yellow", isNew: false },
  { id: "vestido-decote-v", name: "Vestido Decote em V", category: "Vestidos", description: "Um decote em V para compor seu look do seu jeito.", colors: [azul, rosa], sizes: [], images: [], price: null, tone: "blue", isNew: false },
  { id: "vestido-verde-classico", name: "Vestido Verde Clássico", category: "Vestidos", description: "Verde para levar um pouco do clima tropical com você.", colors: [verde], sizes: [], images: [], price: null, tone: "yellow", isNew: false },
  // Os quatro nomes abaixo são sugestões de exemplo, não produtos confirmados da loja.
  { id: "conjunto-sol", name: "Conjunto Sol", category: "Conjuntos", description: "Uma sugestão de look para a coleção de verão.", colors: [amarelo, branco], sizes: [], images: [], price: null, tone: "yellow", isNew: false },
  { id: "macaquinho-brisa", name: "Macaquinho Brisa", category: "Macaquinhos", description: "Uma sugestão de peça para os seus dias de verão.", colors: [azul, bebe], sizes: [], images: [], price: null, tone: "blue", isNew: false },
  { id: "vestido-tropical", name: "Vestido Tropical", category: "Vestidos", description: "Uma sugestão colorida para compor a coleção.", colors: [rosa, verde], sizes: [], images: [], price: null, tone: "pink", isNew: false },
  { id: "macaquinho-alegria", name: "Macaquinho Alegria", category: "Macaquinhos", description: "Uma sugestão para quem gosta de cor no look.", colors: [amarelo, rosa], sizes: [], images: [], price: null, tone: "pink", isNew: false },
];
export const categories: Category[] = ["Conjuntos", "Macaquinhos", "Vestidos"];
