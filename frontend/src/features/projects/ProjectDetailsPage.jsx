import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays as CalendarBlank,
  UserPlus,
} from "lucide-react";
import { useResource } from "../../hooks/useResource";
import { api } from "../../api/httpClient";
import { Loading, ErrorState } from "../../components/ui/State";
import Avatar from "../../components/ui/Avatar";
import StatusBadge from "../../components/ui/StatusBadge";
import TaskList from "../tasks/TaskList";
import CommentList from "../comments/CommentList";
import FileList from "../files/FileList";
export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { data, loading, error, reload } = useResource(`/projects/${id}`);
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);
  async function invite(event) {
    event.preventDefault();
    setBusy(true);
    setActionError("");
    try {
      await api(`/projects/${id}/members`, {
        method: "POST",
        body: { email: new FormData(event.currentTarget).get("email") },
      });
      reload();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusy(false);
    }
  }
  async function status(value) {
    setBusy(true);
    setActionError("");
    try {
      await api(`/projects/${id}`, {
        method: "PATCH",
        body: { status: value },
      });
      reload();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusy(false);
    }
  }
  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} retry={reload} />;
  const { project, tasks, comments, files, members } = data;
  return (
    <>
      <Link to="/projects" className="back-link">
        <ArrowLeft size={17} />
        Tous les projets
      </Link>
      <div className="page-heading">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      {actionError && <ErrorState message={actionError} />}
      <div className="detail-grid">
        <div className="detail-main">
          <TaskList tasks={tasks} projectId={id} onChange={reload} />
          <CommentList comments={comments} projectId={id} onChange={reload} />
        </div>
        <aside className="detail-side">
          <section className="panel">
            <h2>À propos du projet</h2>
            <label>
              Statut
              <select
                value={project.status}
                disabled={busy}
                onChange={(event) => status(event.target.value)}
              >
                <option value="active">En cours</option>
                <option value="paused">En pause</option>
                <option value="completed">Terminé</option>
              </select>
            </label>
            <p className="project-date">
              <CalendarBlank size={18} />
              {project.due_date
                ? new Date(project.due_date).toLocaleDateString("fr-FR")
                : "Sans échéance"}
            </p>
            <h3>L’équipe</h3>
            {members.map((member) => (
              <div className="member-row" key={member.id}>
                <Avatar name={member.name} size="small" />
                <span>{member.name}</span>
              </div>
            ))}
            <form className="stack-form invite-form" onSubmit={invite}>
              <label>
                Ajouter un membre
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Courriel du membre"
                />
              </label>
              <button disabled={busy} className="button secondary small">
                <UserPlus size={16} />
                Inviter
              </button>
            </form>
          </section>
          <FileList files={files} projectId={id} onChange={reload} />
        </aside>
      </div>
    </>
  );
}
