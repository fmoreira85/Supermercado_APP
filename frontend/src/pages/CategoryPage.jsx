import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PromotionCard } from "../components/PromotionCard";
import { PublicHeader } from "../components/PublicHeader";
import { WhatsAppFab } from "../components/WhatsAppFab";
import { api } from "../lib/api";

export function CategoryPage() {
  const { slug } = useParams();
  const [settings, setSettings] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [promotions, setPromotions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getPromotions(slug), api.getCategories(), api.getSettings()])
      .then(([promotionData, categoryData, settingsData]) => {
        setPromotions(promotionData);
        setSettings(settingsData);
        setCategoryName(
          categoryData.find((category) => category.slug === slug)?.name || "Categoria"
        );
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="page-shell">
      <div className="app-frame">
        <PublicHeader settings={settings} />
        <main className="public-main">
          <section className="section-heading">
            <div>
              <Link to="/" className="back-link">
                Voltar para home
              </Link>
              <h1>{categoryName}</h1>
              <p>Ofertas filtradas por categoria para facilitar a busca.</p>
            </div>
          </section>

          {loading ? <div className="loading-card">Carregando categoria...</div> : null}
          {error ? <div className="error-card">{error}</div> : null}
          {!loading && !error && promotions.length === 0 ? (
            <div className="empty-card">
              Nao ha promocoes ativas para esta categoria no momento.
            </div>
          ) : null}

          <section className="promotion-grid">
            {promotions.map((promotion) => (
              <PromotionCard
                key={promotion.id}
                promotion={promotion}
                whatsappNumber={settings?.whatsappNumber}
              />
            ))}
          </section>
        </main>
      </div>

      <WhatsAppFab number={settings?.whatsappNumber} />
    </div>
  );
}
