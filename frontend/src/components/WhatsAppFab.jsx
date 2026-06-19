import { createWhatsAppUrl } from "../lib/formatters";

export function WhatsAppFab({ number }) {
  return (
    <a
      className="whatsapp-fab"
      href={createWhatsAppUrl(number, "Ola! Quero falar com o mercado sobre as promocoes.")}
      target="_blank"
      rel="noreferrer"
    >
      WhatsApp
    </a>
  );
}
