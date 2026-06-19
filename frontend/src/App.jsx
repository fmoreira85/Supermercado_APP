import { Navigate, Route, Routes } from "react-router-dom";
import { AdminLayout } from "./components/AdminLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminPromotionFormPage } from "./pages/AdminPromotionFormPage";
import { AdminPromotionsPage } from "./pages/AdminPromotionsPage";
import { AdminSettingsPage } from "./pages/AdminSettingsPage";
import { CategoryPage } from "./pages/CategoryPage";
import { HomePage } from "./pages/HomePage";
import { PromotionDetailPage } from "./pages/PromotionDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/categoria/:slug" element={<CategoryPage />} />
      <Route path="/promocao/:id" element={<PromotionDetailPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="promocoes" replace />} />
        <Route path="promocoes" element={<AdminPromotionsPage />} />
        <Route path="promocoes/nova" element={<AdminPromotionFormPage />} />
        <Route path="promocoes/:id/editar" element={<AdminPromotionFormPage />} />
        <Route path="configuracoes" element={<AdminSettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
