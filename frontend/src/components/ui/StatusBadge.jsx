export const statusLabels = {
  active: "En cours",
  paused: "En pause",
  completed: "Terminé",
};
export default function StatusBadge({ status }) {
  return (
    <span className={`status status-${status}`}>
      <span />
      {statusLabels[status] || status}
    </span>
  );
}
