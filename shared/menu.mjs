export const MENU_TIME_ZONE = "America/Sao_Paulo";
export const MENU_CATEGORIES = [
  "Pratos do dia",
  "Marmitex",
  "Buffet",
  "Acompanhamentos",
  "Saladas",
  "Bebidas",
];

export function todayInBrazil(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: MENU_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type) => parts.find((part) => part.type === type).value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function isMenuDate(value) {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(value))
    return false;
  const date = new Date(`${value}T12:00:00Z`);
  return (
    !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value
  );
}

export const formatMenuDate = (date) =>
  new Intl.DateTimeFormat("pt-BR", {
    timeZone: MENU_TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${date}T12:00:00Z`));
export const formatPrice = (cents) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    cents / 100,
  );
export function priceToCents(value) {
  const price = String(value)
    .trim()
    .replace(/^R\$\s*/, "");
  if (!/^\d{1,5}(?:[,.]\d{1,2})?$/.test(price)) return null;
  const [whole, decimal = ""] = price.split(/[,.]/);
  const cents = Number(whole) * 100 + Number(decimal.padEnd(2, "0"));
  return cents > 0 && cents <= 9999999 ? cents : null;
}

export const emptyMenu = (date = todayInBrazil()) => ({
  date,
  title: "Cardápio do dia",
  note: "",
  items: [],
});
