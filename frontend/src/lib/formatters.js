import { getAssetUrl } from "./api";

export function formatMoney(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(Number(value || 0));
}

export function resolveImageUrl(value) {
  return getAssetUrl(value);
}

export function createWhatsAppUrl(number, message) {
  const cleanNumber = String(number || "").replace(/\D/g, "");
  const text = encodeURIComponent(message || "Ola! Vim pelo app de promocoes.");
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
