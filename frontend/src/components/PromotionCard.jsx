import { Link } from "react-router-dom";
import { createWhatsAppUrl, formatMoney, resolveImageUrl } from "../lib/formatters";

export function PromotionCard({ promotion, whatsappNumber }) {
  const imageUrl = resolveImageUrl(promotion.imageUrl);

  return (
    <article className="promotion-card">
      <div className="card-media">
        {imageUrl ? (
          <img src={imageUrl} alt={promotion.name} />
        ) : (
          <div className="placeholder-media">
            <span>{promotion.categoryName || "Oferta"}</span>
          </div>
        )}
        <span className="offer-badge">Oferta</span>
      </div>

      <div className="card-content">
        <p className="card-category">{promotion.categoryName || "Promocao"}</p>
        <h3>{promotion.name}</h3>
        <div className="price-block">
          <span className="old-price">{formatMoney(promotion.oldPrice)}</span>
          <strong>{formatMoney(promotion.promotionalPrice)}</strong>
        </div>
        <div className="card-actions">
          <Link className="secondary-button" to={`/promocao/${promotion.id}`}>
            Ver detalhes
          </Link>
          <a
            className="primary-button"
            href={createWhatsAppUrl(
              whatsappNumber,
              promotion.whatsappMessage ||
                `Ola! Tenho interesse na promocao de ${promotion.name}.`
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
