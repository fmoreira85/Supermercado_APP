import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { resolveImageUrl } from "../lib/formatters";
import { useAuth } from "../state/AuthContext";

const emptyForm = {
  name: "",
  description: "",
  oldPrice: "",
  promotionalPrice: "",
  categoryId: "",
  whatsappMessage: "",
  imageUrl: "",
  featured: false,
  active: true
};

export function AdminPromotionFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = useMemo(() => Boolean(id), [id]);
  const previewImageUrl = useMemo(() => {
    if (imageFile) {
      return URL.createObjectURL(imageFile);
    }

    return resolveImageUrl(form.imageUrl);
  }, [form.imageUrl, imageFile]);

  useEffect(() => {
    Promise.all([api.getAdminCategories(token), api.getAdminPromotions(token)])
      .then(([categoryData, promotionData]) => {
        setCategories(categoryData);

        if (id) {
          const currentPromotion = promotionData.find((item) => item.id === id);

          if (currentPromotion) {
            setForm({
              name: currentPromotion.name || "",
              description: currentPromotion.description || "",
              oldPrice: currentPromotion.oldPrice || "",
              promotionalPrice: currentPromotion.promotionalPrice || "",
              categoryId: currentPromotion.categoryId || "",
              whatsappMessage: currentPromotion.whatsappMessage || "",
              imageUrl: currentPromotion.imageUrl || "",
              featured: Boolean(currentPromotion.featured),
              active: Boolean(currentPromotion.active)
            });
          }
        }
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [id, token]);

  useEffect(() => {
    return () => {
      if (imageFile) {
        URL.revokeObjectURL(previewImageUrl);
      }
    };
  }, [imageFile, previewImageUrl]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (!isEditing && !imageFile && !String(form.imageUrl || "").trim()) {
        throw new Error("Envie uma imagem para que o produto apareca no card publico.");
      }

      let imageUrl = form.imageUrl;

      if (imageFile) {
        const uploadResponse = await api.uploadImage(token, imageFile);
        imageUrl = uploadResponse.imageUrl;
      }

      const payload = {
        ...form,
        imageUrl,
        oldPrice: Number(form.oldPrice || 0),
        promotionalPrice: Number(form.promotionalPrice || 0)
      };

      if (isEditing) {
        await api.updatePromotion(token, id, payload);
      } else {
        await api.createPromotion(token, payload);
      }

      navigate("/admin/promocoes");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="admin-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Formulario</p>
          <h1>{isEditing ? "Editar promocao" : "Nova promocao"}</h1>
        </div>
        <Link className="secondary-button" to="/admin/promocoes">
          Voltar
        </Link>
      </div>

      {loading ? <div className="loading-card">Carregando formulario...</div> : null}

      <form className="admin-form-card" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Nome</span>
          <input
            required
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
        </label>

        <label className="form-field">
          <span>Descricao</span>
          <textarea
            rows="4"
            value={form.description}
            onChange={(event) =>
              setForm((current) => ({ ...current, description: event.target.value }))
            }
          />
        </label>

        <div className="form-grid">
          <label className="form-field">
            <span>Preco antigo</span>
            <input
              type="number"
              step="0.01"
              value={form.oldPrice}
              onChange={(event) =>
                setForm((current) => ({ ...current, oldPrice: event.target.value }))
              }
            />
          </label>

          <label className="form-field">
            <span>Preco promocional</span>
            <input
              type="number"
              step="0.01"
              required
              value={form.promotionalPrice}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  promotionalPrice: event.target.value
                }))
              }
            />
          </label>
        </div>

        <label className="form-field">
          <span>Categoria</span>
          <select
            value={form.categoryId}
            onChange={(event) =>
              setForm((current) => ({ ...current, categoryId: event.target.value }))
            }
          >
            <option value="">Selecione</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span>Mensagem pronta do WhatsApp</span>
          <textarea
            rows="3"
            value={form.whatsappMessage}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                whatsappMessage: event.target.value
              }))
            }
          />
        </label>

        <label className="form-field">
          <span>Imagem do produto</span>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setImageFile(event.target.files?.[0] || null)}
          />
        </label>

        <label className="form-field">
          <span>Ou use uma URL de imagem</span>
          <input
            value={form.imageUrl}
            onChange={(event) =>
              setForm((current) => ({ ...current, imageUrl: event.target.value }))
            }
          />
        </label>

        <div className="image-preview-card">
          <p className="eyebrow">Previa do card</p>
          {previewImageUrl ? (
            <img
              src={previewImageUrl}
              alt="Previa da promocao"
              className="image-preview-media"
            />
          ) : (
            <div className="placeholder-media preview-placeholder">
              <span>A imagem cadastrada aparecera no card publico.</span>
            </div>
          )}
        </div>

        <div className="checkbox-row">
          <label>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) =>
                setForm((current) => ({ ...current, featured: event.target.checked }))
              }
            />
            Destacar na vitrine
          </label>

          <label>
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) =>
                setForm((current) => ({ ...current, active: event.target.checked }))
              }
            />
            Promocao ativa
          </label>
        </div>

        {error ? <div className="error-card compact">{error}</div> : null}

        <button type="submit" className="primary-button wide-button" disabled={saving}>
          {saving ? "Salvando..." : "Salvar promocao"}
        </button>
      </form>
    </section>
  );
}
