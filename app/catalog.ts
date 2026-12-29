export const sizes = ["Compacto", "Sedã", "SUV", "Picape"];
export const parts = [
  "Capô",
  "Retrovisores",
  "Para-choque dianteiro",
  "Faróis",
  "Portas",
  "Teto",
];
export const finishes = ["Preto fosco", "Prata acetinado", "Azul metálico"];
export const services = [
  "Lavagem detalhada",
  "Higienização",
  "Polimento",
  "PPF",
  "Vitrificação",
  "Envelopamento",
];
export const needs = [
  "Sujeira externa",
  "Bancos manchados",
  "Perda de brilho",
  "Carro novo",
  "Ainda tenho dúvida",
  "Riscos leves",
  "Mudar a cor",
  "Pedras na estrada",
  "Facilitar a lavagem",
];
export const suggestions = [[0], [1], [2], [3, 4], [], [2], [5], [3], [4]];
export const notes = [
  "A pré-lavagem com espuma solta a sujeira antes do contato com a pintura. Depois vêm a lavagem manual da carroceria, a limpeza das rodas e a secagem com microfibra. Manchas de seiva ou piche pedem avaliação.",
  "A aspiração remove a sujeira solta. Em seguida, bancos, carpetes e painéis recebem produtos adequados ao tecido, couro ou plástico. O tempo de secagem e a remoção de manchas variam conforme o material.",
  "Sob luz de inspeção, avaliamos o verniz e fazemos um teste em uma pequena área. O polimento reduz marcas circulares e riscos superficiais. Riscos que atravessam o verniz podem exigir repintura.",
  "Uma película transparente ajuda a proteger a pintura contra pedrinhas e riscos leves. Para quem pega estrada, a proteção frontal cobre capô, faróis, retrovisores e para-choque. Escolha as peças na foto.",
  "Após a descontaminação da pintura, o revestimento cerâmico ajuda a repelir água e facilita as próximas lavagens. O estado do verniz determina se é preciso polir antes da aplicação.",
  "O filme adesivo muda a cor ou o acabamento do carro. Antes da instalação, é importante verificar repinturas e áreas com verniz solto. Compare três acabamentos na foto e confirme a cor com uma amostra física.",
];
const prices = [12000, 28000];
const factors = [100, 110, 120, 130];
export function price(index: number, size: number) {
  return prices[index] ? Math.round((prices[index] * factors[size]) / 100) : 0;
}
export function money(value: number) {
  return (value / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
export function toggle(list: number[], id: number) {
  return list.includes(id) ? list.filter((i) => i !== id) : [...list, id];
}
export function today() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo",
  }).format(new Date());
}
export function validDate(date: string) {
  return (
    date > today() &&
    Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0, 10) === date
  );
}
export const initial = {
  size: -1,
  need: -1,
  items: [] as number[],
  areas: [] as number[],
  finish: -1,
};
export type Order = typeof initial;
export function changeItem(order: Order, id: number) {
  const items = toggle(order.items, id);
  return {
    ...order,
    items,
    areas: items.includes(3) ? order.areas : [],
    finish: items.includes(5) ? order.finish : -1,
  };
}
export function estimate({ items, size }: Order) {
  const total = items.reduce((sum, id) => sum + price(id, size), 0);
  if (!total) return "A consultar";
  return (
    (items.some((id) => !prices[id]) ? "Subtotal estimado" : "Total estimado") +
    " · " +
    money(total)
  );
}

export const maxYear = Number(today().slice(0, 4)) + 1;
export function validYear(value: string) {
  return (
    value === "" ||
    (/^\d{4}$/.test(value) && +value >= 1886 && +value <= maxYear)
  );
}
export const care = [
  ["2–4 horas", "Seque com microfibra limpa para evitar marcas de água."],
  [
    "4–8 horas",
    "Espere o tecido secar completamente antes de fechar o veículo.",
  ],
  [
    "1–2 dias",
    "A correção é permanente nas marcas removidas. Lavagens abrasivas criam novos riscos.",
  ],
  [
    "1–5 dias",
    "Evite jato de alta pressão nas bordas. A vida útil depende do filme e da exposição ao sol.",
  ],
  [
    "1–2 dias",
    "Respeite o tempo de cura do produto. A repelência diminui com o uso e exige manutenção.",
  ],
  [
    "2–5 dias",
    "Prefira lavagem manual. Sol e abrasão aceleram o desgaste do adesivo.",
  ],
];
export const phone = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "");
export const whatsapp =
  phone && /^\d{10,15}$/.test(phone) ? "https://wa.me/" + phone : "";
