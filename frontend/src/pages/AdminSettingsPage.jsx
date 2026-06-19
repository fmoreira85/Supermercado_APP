import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../state/AuthContext";

export function AdminSettingsPage() {
  const { token } = useAuth();
  const [form, setForm] = useState({
    marketName: "",
    logoUrl: "",
    whatsappNumber: "",
    address: "",
    primaryColor: "#dd3d26",
    secondaryColor: "#ffc84d"
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getSettings()
      .then((settings) => setForm(settings))
      .catch((requestError) => setError(requestError.message));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      await api.updateSettings(token, form);
      setMessage("Configuracoes atualizadas com sucesso.");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <section className="admin-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Identidade da loja</p>
          <h1>Configuracoes</h1>
        </div>
      </div>

      <form className="admin-form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label className="form-field">
            <span>Nome da loja</span>
            <input
              value={form.marketName}
              onChange={(event) =>
                setForm((current) => ({ ...current, marketName: event.target.value }))
              }
            />
          </label>

          <label className="form-field">
            <span>WhatsApp</span>
            <input
              value={form.whatsappNumber}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  whatsappNumber: event.target.value
                }))
              }
            />
          </label>
        </div>

        <label className="form-field">
          <span>Endereco</span>
          <input
            value={form.address}
            onChange={(event) =>
              setForm((current) => ({ ...current, address: event.target.value }))
            }
          />
        </label>

        <label className="form-field">
          <span>Logo URL</span>
          <input
            value={form.logoUrl}
            onChange={(event) =>
              setForm((current) => ({ ...current, logoUrl: event.target.value }))
            }
          />
        </label>

        <div className="form-grid">
          <label className="form-field">
            <span>Cor principal</span>
            <input
              type="color"
              value={form.primaryColor}
              onChange={(event) =>
                setForm((current) => ({ ...current, primaryColor: event.target.value }))
              }
            />
          </label>

          <label className="form-field">
            <span>Cor secundaria</span>
            <input
              type="color"
              value={form.secondaryColor}
              onChange={(event) =>
                setForm((current) => ({ ...current, secondaryColor: event.target.value }))
              }
            />
          </label>
        </div>

        {message ? <div className="success-card compact">{message}</div> : null}
        {error ? <div className="error-card compact">{error}</div> : null}

        <button type="submit" className="primary-button wide-button">
          Salvar configuracoes
        </button>
      </form>
    </section>
  );
}
