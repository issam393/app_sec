import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../../components/ui/Modal";
import { api } from "../../api/httpClient";
export default function ProjectForm({ onClose }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const project = await api("/projects", {
        method: "POST",
        body: Object.fromEntries(new FormData(event.currentTarget)),
      });
      onClose();
      navigate(`/projects/${project.id}`);
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title="Un nouveau projet" onClose={onClose}>
      <form onSubmit={submit} className="stack-form">
        <label>
          Nom du projet
          <input
            autoFocus
            name="title"
            required
            maxLength={190}
            placeholder="Une nouvelle idée…"
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            rows={3}
            placeholder="Que souhaitez-vous accomplir ?"
          />
        </label>
        <div className="form-columns">
          <label>
            Catégorie
            <select name="category">
              <option>Produit</option>
              <option>Design</option>
              <option>Développement</option>
              <option>Marketing</option>
            </select>
          </label>
          <label>
            Échéance
            <input name="due_date" type="date" />
          </label>
        </div>
        <label>
          Couleur
          <select name="color">
            <option value="mint">Menthe</option>
            <option value="peach">Pêche</option>
            <option value="lavender">Lavande</option>
            <option value="blue">Bleu</option>
          </select>
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>
            Annuler
          </button>
          <button className="button primary" disabled={busy}>
            {busy ? "Création…" : "Créer le projet"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
