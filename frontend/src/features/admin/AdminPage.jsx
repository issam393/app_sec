import { useState } from "react";
import { Link } from "react-router-dom";
import { useResource } from "../../hooks/useResource";
import { api } from "../../api/httpClient";
import { Loading, ErrorState } from "../../components/ui/State";
import Avatar from "../../components/ui/Avatar";
export default function AdminPage() {
  const stats = useResource("/admin/stats");
  const users = useResource("/admin/users");
  const projects = useResource("/admin/projects");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function changeRole(id, role) {
    setBusy(true);
    setError("");
    try {
      await api(`/admin/users/${id}`, { method: "PATCH", body: { role } });
      users.reload();
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }
  if (stats.loading || users.loading || projects.loading) return <Loading />;
  if (stats.error || users.error || projects.error)
    return (
      <ErrorState
        message={stats.error || users.error || projects.error}
        retry={() => {
          stats.reload();
          users.reload();
          projects.reload();
        }}
      />
    );
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">GESTION DE L’ESPACE</p>
          <h1>Administration</h1>
          <p>Une vue d’ensemble de votre communauté et de ses projets.</p>
        </div>
      </div>
      <div className="admin-stats">
        {[
          ["Utilisateurs", stats.data.users],
          ["Projets", stats.data.projects],
          ["Messages", stats.data.messages],
          ["Fichiers", stats.data.files],
        ].map(([label, value]) => (
          <div className="panel" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      {error && <ErrorState message={error} />}
      <section className="panel">
        <h2>Utilisateurs</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Membre</th>
                <th>Courriel</th>
                <th>Rôle</th>
              </tr>
            </thead>
            <tbody>
              {users.data.map((user) => (
                <tr key={user.id}>
                  <td>
                    <span className="table-user">
                      <Avatar name={user.name} size="small" />
                      {user.name}
                    </span>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      aria-label={`Rôle de ${user.name}`}
                      value={user.role}
                      disabled={busy}
                      onChange={(event) =>
                        changeRole(user.id, event.target.value)
                      }
                    >
                      <option value="user">Utilisateur</option>
                      <option value="admin">Administrateur</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel admin-projects">
        <h2>Tous les projets</h2>
        {projects.data.map((project) => (
          <Link key={project.id} to={`/projects/${project.id}`}>
            <span>{project.title}</span>
            <small>{project.owner_name}</small>
          </Link>
        ))}
      </section>
    </>
  );
}
