import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import { formatMoney } from "../lib/formatters";
import { useAuth } from "../state/AuthContext";

export function AdminPromotionsPage() {
  const { token } = useAuth();
  const [promotions, setPromotions] = useState([]);
  const [error, setError] = useState("");
  const [pendingPromotionId, setPendingPromotionId] = useState("");

  function loadPromotions() {
    api
      .getAdminPromotions(token)
      .then(setPromotions)
      .catch((requestError) => setError(requestError.message));
  }

  useEffect(() => {
    loadPromotions();
  }, [token]);

  async function handleDelete(id) {
    if (!window.confirm("Deseja remover esta promocao?")) {
      return;
    }

    try {
      setError("");
      await api.deletePromotion(token, id);
      loadPromotions();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleToggle(id) {
    try {
      setError("");
      setPendingPromotionId(id);
      const updatedPromotion = await api.togglePromotion(token, id);

      setPromotions((current) =>
        current.map((promotion) =>
          promotion.id === id
            ? {
                ...promotion,
                active: updatedPromotion.active,
                updatedAt: updatedPromotion.updatedAt
              }
            : promotion
        )
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPendingPromotionId("");
    }
  }

  return (
    <section className="admin-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CRUD principal</p>
          <h1>Promocoes</h1>
        </div>
        <Link className="primary-button" to="/admin/promocoes/nova">
          Nova promocao
        </Link>
      </div>

      {error ? <div className="error-card">{error}</div> : null}

      <div className="admin-list">
        {promotions.map((promotion) => (
          <article className="admin-card" key={promotion.id}>
            <div className="admin-card-header">
              <div>
                <h2>{promotion.name}</h2>
                <p className="muted-text">
                  {promotion.categoryName || "Sem categoria"} ·{" "}
                  {formatMoney(promotion.promotionalPrice)}
                </p>
              </div>
              <span className={promotion.active ? "status-pill on" : "status-pill off"}>
                {promotion.active ? "Ativa" : "Inativa"}
              </span>
            </div>

            <div className="inline-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => handleToggle(promotion.id)}
                disabled={pendingPromotionId === promotion.id}
              >
                {pendingPromotionId === promotion.id
                  ? "Salvando..."
                  : promotion.active
                    ? "Desativar"
                    : "Ativar"}
              </button>
              <Link
                className="secondary-button"
                to={`/admin/promocoes/${promotion.id}/editar`}
              >
                Editar
              </Link>
              <button
                type="button"
                className="ghost-button danger-button"
                onClick={() => handleDelete(promotion.id)}
              >
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
