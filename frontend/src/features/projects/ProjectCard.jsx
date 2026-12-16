import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays as CalendarBlank,
  SquareCheck as CheckSquare,
  Layers as Stack,
} from "lucide-react";
import Avatar from "../../components/ui/Avatar";
import StatusBadge from "../../components/ui/StatusBadge";
export default function ProjectCard({ project }) {
  const progress = project.task_count
    ? Math.round((project.done_count / project.task_count) * 100)
    : 0;
  const due = project.due_date
    ? new Date(project.due_date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
      })
    : "Sans échéance";
  return (
    <Link className="project-card" to={`/projects/${project.id}`}>
      <div className={`project-art art-${project.color}`}>
        <div className="art-orbit" />
        <div className="art-tile">
          <Stack size={38} />
        </div>
        <span className="art-category">{project.category}</span>
        <ArrowUpRight size={20} />
      </div>
      <div className="project-card-body">
        <div className="project-card-status">
          <StatusBadge status={project.status} />
          <span className="muted">{project.category}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description || "Votre prochain projet commence ici."}</p>
        <div className="progress-label">
          <span>Progression</span>
          <strong>{progress}%</strong>
        </div>
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="project-card-footer">
          <div className="avatar-stack">
            {project.members?.slice(0, 3).map((member) => (
              <Avatar key={member.id} name={member.name} size="small" />
            ))}
          </div>
          <span>
            <CheckSquare size={15} />
            {project.done_count}/{project.task_count}
          </span>
          <span>
            <CalendarBlank size={15} />
            {due}
          </span>
        </div>
      </div>
    </Link>
  );
}
