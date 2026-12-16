export const business = {
  name: "Restaurante Independência",
  phone: "(19) 3869-6000",
  whatsapp: "551938696000",
  instagram: "https://www.instagram.com/restauranteindependencia/",
  maps: "https://www.google.com/maps/search/?api=1&query=Restaurante+Independ%C3%AAncia+Av.+Independ%C3%AAncia+114+Valinhos+SP",
};
export const whatsappLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
export const todayLink = whatsappLink(
  "Olá! Gostaria de conhecer o cardápio de hoje do Restaurante Independência.",
);
