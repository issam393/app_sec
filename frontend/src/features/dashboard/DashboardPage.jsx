import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  ArrowRight,
  Folder as FolderSimple,
  CheckCircle,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { useResource } from "../../hooks/useResource";
import { Loading, ErrorState } from "../../components/ui/State";
import ProjectCard from "../projects/ProjectCard";
import ProjectForm from "../projects/ProjectForm";
export default function DashboardPage() {
  const { user } = useAuth();
  const { data: projects, error, loading, reload } = useResource("/projects");
  const [creating, setCreating] = useState(false);
  const date = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} retry={reload} />;
  const done = projects.reduce((total, p) => total + Number(p.done_count), 0);
  const total = projects.reduce((total, p) => total + Number(p.task_count), 0);
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow date-label">{date}</p>
          <h1>
            Bonjour, {user.name.split(" ")[0]}
            <span className="greeting-dot">.</span>
          </h1>
          <p>Un nouvel élan pour vos idées et votre équipe.</p>
        </div>
        <button className="button primary" onClick={() => setCreating(true)}>
          <Plus size={18} />
          Nouveau projet
        </button>
      </div>
      <section className="welcome-banner">
        <div>
          <span className="banner-kicker">VOTRE ESPACE, VOTRE ÉLAN</span>
          <h2>
            Les grands projets commencent
            <br />
            par une bonne collaboration.
          </h2>
          <p>Un endroit pour organiser, échanger et avancer ensemble.</p>
          <Link to="/messages">
            Retrouver mon équipe <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="collaboration-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="floating-sheet sheet-back">
            <div />
            <div />
            <div />
          </div>
          <div className="floating-sheet sheet-front">
            <span>
              <CheckCircle size={22} /> En bonne voie
            </span>
            <div />
            <div />
            <div className="sheet-avatars">
              <b>AM</b>
              <b>BB</b>
              <b>SH</b>
            </div>
          </div>
          <span className="floating-star">✳</span>
        </div>
      </section>
      <div className="stats-row">
        {[
          [
            FolderSimple,
            "Projets en cours",
            projects.filter((p) => p.status === "active").length,
            "Des idées qui prennent forme",
          ],
          [
            CheckCircle,
            "Tâches terminées",
            done,
            `Sur ${total} tâches au total`,
          ],
          [Clock, "À faire & en cours", total - done, "Chaque étape compte"],
        ].map(([Icon, label, value, detail]) => (
          <div className="stat" key={label}>
            <span className="stat-icon">
              <Icon size={23} />
            </span>
            <div>
              <span>{label}</span>
              <strong>{value.toString().padStart(2, "0")}</strong>
              <small>{detail}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="section-heading">
        <div>
          <h2>Projets récents</h2>
          <p>Gardez le fil de ce qui compte.</p>
        </div>
        <Link className="text-link" to="/projects">
          Tous les projets <ArrowRight size={17} />
        </Link>
      </div>
      <div className="project-grid">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      {!projects.length && (
        <div className="empty-state">
          <h3>Votre espace est prêt.</h3>
          <p>Créez votre premier projet pour commencer.</p>
        </div>
      )}
      {creating && <ProjectForm onClose={() => setCreating(false)} />}
    </>
  );
}
