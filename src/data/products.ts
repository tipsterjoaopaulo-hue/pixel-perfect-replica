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
const verdeAgua = { name: "Verde-água", hex: "#8FE3C0" };
const marrom = { name: "Marrom", hex: "#7A4A2B" };
const floral = { name: "Floral", hex: "#F28BB4" };
// Catálogo inicial montado a partir dos posts do Instagram @donnaboutiqueav.
// Fotos reais dos posts em public/produtos/. Confirme com a loja quais peças
// seguem disponíveis antes de divulgar o site como loja oficial.
// price: null = "Preço no WhatsApp". Preencha em reais (ex.: 129.90) somente com preço real.
// sizes: [] = tamanho a confirmar. Informe somente tamanhos reais, como ["34", "36", "38"].
// isNew controla o adesivo NOVO, sem alegações sobre estoque ou popularidade.
export const products: Product[] = [
  { id: "conjunto-vibe", name: "Conjunto Vibe", category: "Conjuntos", description: "Look versátil, com muitas possibilidades de uso e conforto para aproveitar os dias de verão.", colors: [rosa, amarelo, azul], sizes: [], images: ["/produtos/conjunto-vibe.svg"], price: null, tone: "pink", isNew: true },
  { id: "conjunto-amarelo-manteiga", name: "Conjunto Amarelo Manteiga", category: "Conjuntos", description: "Amarelo manteiga, uma das cores queridinhas do verão, em um conjunto lindo e versátil.", colors: [amarelo], sizes: ["34", "36", "38"], images: ["/produtos/conjunto-amarelo-manteiga.svg"], price: null, tone: "yellow", isNew: true },
  { id: "conjunto-chifon", name: "Conjunto Chifon", category: "Conjuntos", description: "Conjunto chifon em amarelo manteiga, perfeito nos detalhes, cores e ângulos.", colors: [amarelo], sizes: [], images: ["/produtos/conjunto-chifon.svg"], price: null, tone: "yellow", isNew: true },
  { id: "conjunto-lancamento", name: "Conjunto Lançamento", category: "Conjuntos", description: "O conjunto lançamento da Donna, disponível no vermelho, branco e rosa bebê.", colors: [vermelho, branco, bebe], sizes: [], images: ["/produtos/conjunto-lancamento.svg"], price: null, tone: "pink", isNew: true },
  { id: "conjunto-short-saia", name: "Conjunto Short-Saia", category: "Conjuntos", description: "Short-saia com blusa de espartilho para regulagem: fresh, leve e com cara de verão.", colors: [rosa], sizes: [], images: ["/produtos/conjunto-short-saia.svg"], price: null, tone: "pink", isNew: false },
  { id: "conjunto-recortes", name: "Conjunto Recortes", category: "Conjuntos", description: "Look rico em recortes e detalhes, com conforto e estilo em uma cor linda.", colors: [azul], sizes: [], images: ["/produtos/conjunto-recortes.svg"], price: null, tone: "blue", isNew: false },
  { id: "macaquinho-charme", name: "Macaquinho Charme", category: "Macaquinhos", description: "Um macaquinho puro charme: leve, confortável e perfeito para qualquer ocasião.", colors: [rosa], sizes: [], images: ["/produtos/macaquinho-charme.svg"], price: null, tone: "pink", isNew: true },
  { id: "macaquinho-2-em-1", name: "Macaquinho 2 em 1", category: "Macaquinhos", description: "O macaquinho 2 em 1 da Donna: uma peça só e você está pronta.", colors: [branco], sizes: [], images: ["/produtos/macaquinho-2-em-1.svg"], price: null, tone: "blue", isNew: false },
  { id: "macaquinho-verao", name: "Macaquinho Verão", category: "Macaquinhos", description: "Aquela peça que você veste e está pronta: fresh, estilosa e confortável.", colors: [verdeAgua], sizes: [], images: ["/produtos/macaquinho-verao.svg"], price: null, tone: "blue", isNew: false },
  { id: "vestido-amarracao", name: "Vestido Amarração", category: "Vestidos", description: "Vestido com duas opções de amarração, nas cores mais amadas do momento.", colors: [azul, marrom, rosa], sizes: [], images: ["/produtos/vestido-amarracao.svg"], price: null, tone: "pink", isNew: false },
  { id: "vestido-longo-floral", name: "Vestido Longo Floral", category: "Vestidos", description: "Vestido longo com decote em V, elástico nas costas, alça regulável e drapeado na frente.", colors: [floral], sizes: [], images: ["/produtos/vestido-longo-floral.svg"], price: null, tone: "yellow", isNew: false },
  { id: "vestido-verde-classico", name: "Vestido Verde Clássico", category: "Vestidos", description: "O modelo clássico agora na cor verde: um espetáculo para os seus eventos.", colors: [verde], sizes: [], images: ["/produtos/vestido-verde-classico.svg"], price: null, tone: "blue", isNew: false },
];
export const categories: Category[] = ["Conjuntos", "Macaquinhos", "Vestidos"];
