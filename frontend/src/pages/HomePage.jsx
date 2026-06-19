import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { InstallPrompt } from "../components/InstallPrompt";
import { PromotionCard } from "../components/PromotionCard";
import { PublicHeader } from "../components/PublicHeader";
import { WhatsAppFab } from "../components/WhatsAppFab";
import { api } from "../lib/api";
import { createWhatsAppUrl } from "../lib/formatters";

export function HomePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    Promise.all([api.getCategories(), api.getPromotions(), api.getSettings()])
      .then(([categoriesData, promotionsData, settingsData]) => {
        setCategories(categoriesData);
        setPromotions(promotionsData);
        setSettings(settingsData);
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-shell">
      <div className="app-frame">
        <PublicHeader settings={settings} />
        <main className="public-main">
          <InstallPrompt />

          <section className="hero-card">
            <div>
              <p className="eyebrow">Promocoes da loja</p>
              <h1>Ofertas simples, bonitas e prontas para vender mais.</h1>
              <p>
                Acompanhe descontos atualizados e fale com o mercado direto pelo
                WhatsApp.
              </p>
              <a
                className="primary-button"
                href={createWhatsAppUrl(
                  settings?.whatsappNumber,
                  "Ola! Quero receber as melhores promocoes do mercado."
                )}
                target="_blank"
                rel="noreferrer"
              >
                Pedir atendimento
              </a>
            </div>
          </section>

          <section className="category-strip">
            <Link to="/" className="category-chip active">
              Todas
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/categoria/${category.slug}`}
                className="category-chip"
              >
                {category.name}
              </Link>
            ))}
          </section>

          <section className="section-heading">
            <div>
              <p className="eyebrow">Catalogo publico</p>
              <h2>Promocoes</h2>
            </div>
          </section>

          {loading ? <div className="loading-card">Carregando promocoes...</div> : null}
          {error ? <div className="error-card">{error}</div> : null}
          {!loading && !error && promotions.length === 0 ? (
            <div className="empty-card">Ainda nao ha promocoes ativas no momento.</div>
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
