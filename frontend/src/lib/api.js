const API_BASE_URL = import.meta.env.DEV
  ? ""
  : import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

async function request(path, options = {}) {
  const { body, token, headers = {}, isFormData = false, ...rest } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers
    },
    body:
      body == null ? undefined : isFormData ? body : JSON.stringify(body)
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Nao foi possivel concluir a solicitacao.");
  }

  return data;
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function getAssetUrl(path) {
  if (!path) {
    return "";
  }

  if (path.startsWith("http") || path.startsWith("data:")) {
    return path;
  }

  return `${API_BASE_URL}${path}`;
}

export const api = {
  health: () => request("/api/health"),
  getPromotions: (category) =>
    request(`/api/promotions${category ? `?category=${category}` : ""}`),
  getPromotion: (id) => request(`/api/promotions/${id}`),
  getAdminPromotions: (token) => request("/api/promotions/admin/all", { token }),
  createPromotion: (token, body) =>
    request("/api/promotions/admin", { method: "POST", token, body }),
  updatePromotion: (token, id, body) =>
    request(`/api/promotions/admin/${id}`, { method: "PUT", token, body }),
  togglePromotion: (token, id) =>
    request(`/api/promotions/admin/${id}/toggle`, { method: "PATCH", token }),
  deletePromotion: (token, id) =>
    request(`/api/promotions/admin/${id}`, { method: "DELETE", token }),
  getCategories: () => request("/api/categories"),
  getAdminCategories: (token) => request("/api/categories/admin/all", { token }),
  createCategory: (token, body) =>
    request("/api/categories/admin", { method: "POST", token, body }),
  updateCategory: (token, id, body) =>
    request(`/api/categories/admin/${id}`, { method: "PUT", token, body }),
  deleteCategory: (token, id) =>
    request(`/api/categories/admin/${id}`, { method: "DELETE", token }),
  getSettings: () => request("/api/settings"),
  updateSettings: (token, body) =>
    request("/api/settings", { method: "PUT", token, body }),
  login: (body) => request("/api/auth/login", { method: "POST", body }),
  me: (token) => request("/api/auth/me", { token }),
  uploadImage: (token, file) => {
    const formData = new FormData();
    formData.append("image", file);

    return request("/api/uploads", {
      method: "POST",
      token,
      body: formData,
      isFormData: true
    });
  }
};
