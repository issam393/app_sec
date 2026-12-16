import { RotateCw as ArrowClockwise, FolderOpen } from "lucide-react";
export function Loading() {
  return (
    <div className="skeleton-grid" aria-label="Chargement" aria-busy="true">
      <div />
      <div />
      <div />
    </div>
  );
}
export function ErrorState({ message, retry }) {
  return (
    <div className="error-state" role="alert">
      <p>{message}</p>
      {retry && (
        <button className="button secondary" onClick={retry}>
          <ArrowClockwise size={16} />
          Réessayer
        </button>
      )}
    </div>
  );
}
export function EmptyState({ title, description, children }) {
  return (
    <div className="empty-state">
      <FolderOpen size={36} />
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}
