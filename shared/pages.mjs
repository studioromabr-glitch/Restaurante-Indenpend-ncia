export const publicPages = {
  "/": {
    label: "Início",
    title: "Restaurante Independência | Comida caseira em Valinhos",
    description:
      "Desde 1991, comida caseira e tradição à mesa em Valinhos. Conheça o cardápio do dia, o buffet e o marmitex do Restaurante Independência.",
  },
  "/cardapio": {
    label: "Cardápio do dia",
    title: "Cardápio do dia | Restaurante Independência",
    description:
      "Confira os pratos, os preços e a disponibilidade do cardápio de hoje do Restaurante Independência, em Valinhos.",
  },
  "/nossa-historia": {
    label: "Nossa história",
    title: "Nossa história desde 1991 | Restaurante Independência",
    description:
      "Conheça a história do Restaurante Independência: mais de 30 anos de comida caseira e encontros à mesa em Valinhos.",
  },
  "/bebidas": {
    label: "Bebidas",
    title: "Bebidas para acompanhar seu almoço | Restaurante Independência",
    description:
      "Confira as bebidas para acompanhar o almoço no Restaurante Independência. Consulte opções, disponibilidade e valores com a equipe em Valinhos.",
  },
  "/marmitex": {
    label: "Marmitex",
    title: "Marmitex e almoço caseiro | Restaurante Independência",
    description:
      "Leve o tempero do Restaurante Independência com você. Consulte o cardápio, escolha seu marmitex e combine a retirada em Valinhos.",
  },
  "/contato": {
    label: "Contato",
    title: "Contato e localização | Restaurante Independência",
    description:
      "Encontre o Restaurante Independência na Av. Independência, 114, em Valinhos. Telefone e WhatsApp: (19) 3869-6000.",
  },
};
export const missingPage = {
  label: "Página não encontrada",
  title: "Página não encontrada | Restaurante Independência",
  description:
    "Volte ao site do Restaurante Independência para conhecer o cardápio, nossa história e nossos contatos.",
};
export const adminPage = {
  label: "Painel",
  title: "Painel do cardápio | Restaurante Independência",
  description: "Área de acesso da equipe do Restaurante Independência.",
};
export function normalizePagePath(value) {
  return value.replace(/\/+$/, "") || "/";
}
