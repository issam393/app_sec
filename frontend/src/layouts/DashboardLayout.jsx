import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutGrid as SquaresFour,
  Folder as FolderSimple,
  MessageCircleMore as ChatCircleDots,
  CircleUserRound as UserCircle,
  ShieldCheck,
  LogOut as SignOut,
  ChevronDown as CaretDown,
  ArrowUpRight,
  Menu as List,
  X,
} from "lucide-react";
import { useAuth } from "../features/auth/AuthContext";
import Avatar from "../components/ui/Avatar";
export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const links = [
    ["/", SquaresFour, "Vue d’ensemble"],
    ["/projects", FolderSimple, "Projets"],
    ["/messages", ChatCircleDots, "Messages"],
    ["/profile", UserCircle, "Mon profil"],
  ];
  if (user.role === "admin")
    links.push(["/admin", ShieldCheck, "Administration"]);
  async function signOut() {
    try {
      await logout();
    } catch (error) {
      setError(error.message);
    }
  }
  return (
    <div className="app-shell">
      <button
        className="mobile-menu icon-button"
        aria-label="Afficher le menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <List size={22} />}
      </button>
      {open && (
        <button
          className="sidebar-overlay"
          aria-label="Fermer le menu"
          onClick={() => setOpen(false)}
        />
      )}
      <aside className={`sidebar ${open ? "is-open" : ""}`}>
        <Link className="brand" to="/">
          <span className="brand-mark">
            <SquaresFour size={24} />
          </span>
          projecthub<span className="brand-dot">.</span>
        </Link>
        <div className="workspace-switch">
          <span className="workspace-icon">P</span>
          <div>
            <strong>Espace ProjectHub</strong>
            <small>Espace collaboratif</small>
          </div>
          <CaretDown size={14} />
        </div>
        <p className="nav-label">ESPACE DE TRAVAIL</p>
        <nav>
          {links.map(([to, Icon, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <div className="note-art">
            <FolderSimple size={34} />
            <ChatCircleDots size={24} />
          </div>
          <strong>
            Les bonnes idées
            <br />
            se construisent ensemble.
          </strong>
          <p>Retrouvez votre équipe et faites avancer vos projets.</p>
          <Link to="/projects">
            Voir mes projets <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="sidebar-user">
          <Link to="/profile">
            <Avatar name={user.name} />
            <span>
              <strong>{user.name}</strong>
              <small>
                {user.role === "admin"
                  ? "Administrateur"
                  : "Membre de l’équipe"}
              </small>
            </span>
          </Link>
          <button
            className="icon-button"
            aria-label="Se déconnecter"
            onClick={signOut}
          >
            <SignOut size={19} />
          </button>
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </aside>
      <main className="main">
        <header className="topbar">
          <span>
            Mon espace <span className="topbar-slash">/</span> ProjectHub
          </span>
          <Link to="/profile" className="topbar-profile">
            <span>{user.name}</span>
            <Avatar name={user.name} size="small" />
          </Link>
        </header>
        <div className="page">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
