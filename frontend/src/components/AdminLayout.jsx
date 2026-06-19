import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

const adminLinks = [
  { to: "/admin/promocoes", label: "Promocoes" },
  { to: "/admin/configuracoes", label: "Configuracoes" }
];

export function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <p className="eyebrow">Painel</p>
          <h1>SouJP Admin</h1>
          <p className="muted-text">{user?.name}</p>
        </div>

        <Link to="/" className="admin-store-link">
          Ver promocoes publicas
        </Link>

        <nav className="admin-nav">
          {adminLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? "admin-link active" : "admin-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="ghost-button" onClick={logout}>
          Sair
        </button>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
