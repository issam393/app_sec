import { useState } from "react";
import { Plus, Search as MagnifyingGlass } from "lucide-react";
import { useResource } from "../../hooks/useResource";
import { Loading, ErrorState, EmptyState } from "../../components/ui/State";
import ProjectCard from "./ProjectCard";
import ProjectForm from "./ProjectForm";
export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [creating, setCreating] = useState(false);
  const { data, error, loading, reload } = useResource(
    `/projects?q=${encodeURIComponent(search)}`,
  );
  const projects = (data || []).filter(
    (project) => filter === "all" || project.status === filter,
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ESPACE DE TRAVAIL</p>
          <h1>Vos projets</h1>
          <p>Toutes vos idées, au même endroit.</p>
        </div>
        <button className="button primary" onClick={() => setCreating(true)}>
          <Plus size={18} />
          Nouveau projet
        </button>
      </div>
      <div className="list-toolbar">
        <div className="tabs">
          {[
            ["all", "Tous les projets"],
            ["active", "En cours"],
            ["paused", "En pause"],
            ["completed", "Terminés"],
          ].map(([value, label]) => (
            <button
              key={value}
              className={filter === value ? "active" : ""}
              onClick={() => setFilter(value)}
            >
              {label}
              {value === "all" && data && <span>{data.length}</span>}
            </button>
          ))}
        </div>
        <form
          className="search-box"
          onSubmit={(event) => {
            event.preventDefault();
            setSearch(new FormData(event.currentTarget).get("q"));
          }}
        >
          <MagnifyingGlass size={18} />
          <input
            name="q"
            aria-label="Rechercher un projet"
            placeholder="Rechercher un projet…"
          />
          <button type="submit" aria-label="Lancer la recherche">
            ↵
          </button>
        </form>
      </div>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} retry={reload} />
      ) : projects.length ? (
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Place à votre prochain projet"
          description="Créez un projet ou ajustez votre recherche."
        >
          <button className="button primary" onClick={() => setCreating(true)}>
            Créer un projet
          </button>
        </EmptyState>
      )}
      {creating && <ProjectForm onClose={() => setCreating(false)} />}
    </>
  );
}
