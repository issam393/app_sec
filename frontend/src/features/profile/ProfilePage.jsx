import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { api } from "../../api/httpClient";
import Avatar from "../../components/ui/Avatar";
export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setError("");
    setSaved(false);
    setBusy(true);
    try {
      setUser(
        await api("/users/me", {
          method: "PATCH",
          body: Object.fromEntries(new FormData(event.currentTarget)),
        }),
      );
      setSaved(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">VOTRE ESPACE PERSONNEL</p>
          <h1>Mon profil</h1>
          <p>Un visage et quelques mots pour votre équipe.</p>
        </div>
      </div>
      <div className="profile-grid">
        <section className="panel profile-summary">
          <Avatar name={user.name} size="large" />
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <span className="status status-active">
            {user.role === "admin" ? "Administrateur" : "Membre de l’équipe"}
          </span>
        </section>
        <section className="panel">
          <h2>Informations personnelles</h2>
          <form className="stack-form" onSubmit={submit}>
            <label>
              Nom complet
              <input
                name="name"
                required
                maxLength={100}
                defaultValue={user.name}
              />
            </label>
            <label>
              Adresse courriel
              <input value={user.email} disabled />
            </label>
            <label>
              Quelques mots sur vous
              <textarea
                name="bio"
                rows={5}
                defaultValue={user.bio || ""}
                placeholder="Présentez-vous à votre équipe…"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {saved && (
              <p className="success-message" role="status">
                Votre profil a été mis à jour.
              </p>
            )}
            <button className="button primary align-end" disabled={busy}>
              {busy ? "Enregistrement…" : "Enregistrer les modifications"}
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
