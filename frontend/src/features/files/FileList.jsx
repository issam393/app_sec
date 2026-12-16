import { useRef, useState } from "react";
import { File, Upload as UploadSimple, ArrowUpRight } from "lucide-react";
import { api } from "../../api/httpClient";
export default function FileList({ files, projectId, onChange }) {
  const input = useRef(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(event) {
    const file = event.target.files[0];
    if (!file) return;
    setBusy(true);
    setError("");
    const body = new FormData();
    body.append("project_id", projectId);
    body.append("file", file);
    try {
      await api("/files", { method: "POST", body });
      onChange();
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>
          Fichiers <span className="count">{files.length}</span>
        </h2>
        <button
          className="icon-button"
          aria-label="Ajouter un fichier"
          disabled={busy}
          onClick={() => input.current.click()}
        >
          <UploadSimple size={20} />
        </button>
      </div>
      <input
        className="sr-only"
        type="file"
        ref={input}
        onChange={upload}
        aria-label="Fichier à téléverser"
      />
      {files.map((file) => (
        <a
          className="file-row"
          key={file.id}
          href={`/uploads/${file.stored_name}`}
          target="_blank"
          rel="noreferrer"
        >
          <File size={24} />
          <span>
            <strong>{file.original_name}</strong>
            <small>{Math.max(1, Math.round(file.size / 1024))} Ko</small>
          </span>
          <ArrowUpRight size={16} />
        </a>
      ))}
      {!files.length && (
        <p className="muted">Les documents de votre équipe apparaîtront ici.</p>
      )}
      <button
        className="upload-zone"
        disabled={busy}
        onClick={() => input.current.click()}
      >
        <UploadSimple size={23} />
        {busy ? "Envoi du fichier…" : "Ajouter une pièce jointe"}
        <small>Jusqu’à 10 Mo par fichier</small>
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
