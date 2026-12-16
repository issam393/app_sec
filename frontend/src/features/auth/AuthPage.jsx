import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight, LayoutGrid as SquaresFour, Check } from "lucide-react";
import { useAuth } from "./AuthContext";
export default function AuthPage({ mode = "login" }) {
  const { user, authenticate, error: connectionError } = useAuth();
  const location = useLocation();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const register = mode === "register";
  if (user) return <Navigate to={location.state?.from || "/"} replace />;
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await authenticate(
        mode,
        Object.fromEntries(new FormData(event.currentTarget)),
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-page">
      <section className="auth-story">
        <Link to="/login" className="brand">
          <span className="brand-mark">
            <SquaresFour size={24} />
          </span>
          projecthub.
        </Link>
        <div>
          <p className="eyebrow">Un espace pour votre équipe</p>
          <h1>
            De belles idées.
            <br />
            De vrais projets.
            <br />
            <span>Ensemble.</span>
          </h1>
          <p>
            Rassemblez vos projets, vos échanges et votre équipe au même
            endroit.
          </p>
          <div className="story-check">
            <Check size={18} /> Moins de dispersion, plus de collaboration.
          </div>
        </div>
        <small>Votre prochaine idée commence ici.</small>
      </section>
      <section className="auth-form-wrap">
        <div className="auth-form">
          <span className="eyebrow">BIENVENUE SUR PROJECTHUB</span>
          <h2>
            {register ? "Créons votre espace." : "Heureux de vous revoir."}
          </h2>
          <p>
            {register
              ? "Quelques informations pour rejoindre votre équipe."
              : "Connectez-vous pour retrouver vos projets."}
          </p>
          <form onSubmit={submit}>
            {register && (
              <label>
                Nom complet
                <input
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Votre nom"
                />
              </label>
            )}
            <label>
              Adresse courriel
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="vous@exemple.com"
              />
            </label>
            <label>
              Mot de passe
              <input
                name="password"
                type="password"
                required
                autoComplete={register ? "new-password" : "current-password"}
                placeholder="Votre mot de passe"
              />
            </label>
            {(error || connectionError) && (
              <p className="form-error" role="alert">
                {error || connectionError}
              </p>
            )}
            <button className="button primary full-width" disabled={busy}>
              {busy
                ? "Un instant…"
                : register
                  ? "Créer mon compte"
                  : "Se connecter"}
              <ArrowRight size={18} />
            </button>
          </form>
          <p className="auth-switch">
            {register ? "Déjà un compte ?" : "Première visite ?"}{" "}
            <Link to={register ? "/login" : "/register"}>
              {register ? "Se connecter" : "Créer un compte"}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
