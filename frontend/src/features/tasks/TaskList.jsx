import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { api } from "../../api/httpClient";
export default function TaskList({ tasks, projectId, onChange }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function change(task) {
    setError("");
    setBusy(true);
    try {
      await api(`/tasks/${task.id}`, {
        method: "PATCH",
        body: { status: task.status === "done" ? "todo" : "done" },
      });
      onChange();
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  async function create(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = event.currentTarget;
    try {
      await api("/tasks", {
        method: "POST",
        body: {
          title: new FormData(form).get("title"),
          project_id: Number(projectId),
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
      <h2>
        Tâches du projet <span className="count">{tasks.length}</span>
      </h2>
      <div className="task-list">
        {tasks.map((task) => (
          <div
            className={`task-row ${task.status === "done" ? "is-done" : ""}`}
            key={task.id}
          >
            <button
              disabled={busy}
              className="task-checkbox"
              aria-label={`Marquer ${task.title} ${task.status === "done" ? "à faire" : "terminée"}`}
              onClick={() => change(task)}
            >
              {task.status === "done" && <Check size={13} />}
            </button>
            <span>{task.title}</span>
            <small>{task.assignee_name || "Non assignée"}</small>
          </div>
        ))}
      </div>
      <form onSubmit={create} className="inline-form">
        <Plus size={18} />
        <input
          name="title"
          required
          maxLength={255}
          placeholder="Ajouter une tâche…"
          aria-label="Nouvelle tâche"
        />
        <button disabled={busy} className="button secondary small">
          Ajouter
        </button>
      </form>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
