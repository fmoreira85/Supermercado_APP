import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PublicHeader } from "../components/PublicHeader";
import { api } from "../lib/api";
import { createWhatsAppUrl, formatMoney, resolveImageUrl } from "../lib/formatters";

export function PromotionDetailPage() {
  const { id } = useParams();
  const [promotion, setPromotion] = useState(null);
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getPromotion(id), api.getSettings()])
      .then(([promotionData, settingsData]) => {
        setPromotion(promotionData);
        setSettings(settingsData);
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [id]);

  const imageUrl = resolveImageUrl(promotion?.imageUrl);

  return (
    <div className="page-shell">
      <div className="app-frame">
        <PublicHeader settings={settings} />
        <main className="public-main">
          <Link to="/" className="back-link">
            Voltar
          </Link>

          {loading ? <div className="loading-card">Carregando promocao...</div> : null}
          {error ? <div className="error-card">{error}</div> : null}

          {promotion ? (
            <article className="detail-card">
              <div className="detail-image">
                {imageUrl ? (
                  <img src={imageUrl} alt={promotion.name} />
                ) : (
                  <div className="placeholder-media large">
                    <span>{promotion.categoryName}</span>
                  </div>
                )}
              </div>

              <div className="detail-content">
                <p className="eyebrow">{promotion.categoryName}</p>
                <h1>{promotion.name}</h1>
                <p>{promotion.description}</p>
                <div className="detail-prices">
                  <span className="old-price">{formatMoney(promotion.oldPrice)}</span>
                  <strong>{formatMoney(promotion.promotionalPrice)}</strong>
                </div>
                <a
                  className="primary-button wide-button"
                  href={createWhatsAppUrl(
                    settings?.whatsappNumber,
                    promotion.whatsappMessage ||
                      `Ola! Quero aproveitar a promocao de ${promotion.name}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chamar no WhatsApp
                </a>
              </div>
            </article>
          ) : null}
        </main>
      </div>
    </div>
  );
}
