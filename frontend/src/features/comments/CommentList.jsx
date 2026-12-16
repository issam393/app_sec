import { useState } from "react";
import { api } from "../../api/httpClient";
import Avatar from "../../components/ui/Avatar";
export default function CommentList({ comments, projectId, onChange }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    try {
      await api("/comments", {
        method: "POST",
        body: {
          project_id: Number(projectId),
          content: new FormData(form).get("content"),
        },
      });
      form.reset();
      onChange();
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="panel">
      <h2>Discussion</h2>
      <div className="comments">
        {comments.map((comment) => (
          <article className="comment" key={comment.id}>
            <Avatar name={comment.author_name} />
            <div>
              <strong>{comment.author_name}</strong>
              <small>
                {new Date(comment.created_at).toLocaleDateString("fr-FR")}
              </small>
              {/* LAB XSS stockée: HTML utilisateur interprété volontairement. */}
              <div
                className="comment-content"
                dangerouslySetInnerHTML={{ __html: comment.content }}
              />
            </div>
          </article>
        ))}
      </div>
      <form className="stack-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="comment-content">
          Votre commentaire
        </label>
        <textarea
          id="comment-content"
          name="content"
          required
          rows={3}
          placeholder="Partagez une idée avec l’équipe…"
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button primary align-end" disabled={busy}>
          {busy ? "Publication…" : "Publier"}
        </button>
      </form>
    </section>
  );
}
