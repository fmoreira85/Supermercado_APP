import { Link, NavLink } from "react-router-dom";

export function PublicHeader({ settings }) {
  return (
    <header className="public-header">
      <div className="brand-badge">SJ</div>
      <div>
        <p className="eyebrow">Promocoes no celular</p>
        <Link to="/" className="brand-link">
          {settings?.marketName || "SouJP Supermercado"}
        </Link>
      </div>
      <NavLink to="/admin/login" className="header-admin-link">
        Admin
      </NavLink>
    </header>
  );
}
