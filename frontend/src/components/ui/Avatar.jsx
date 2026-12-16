export default function Avatar({ name = "", size = "normal" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <span
      title={name}
      className={`avatar avatar-${size} tone-${name.length % 4}`}
    >
      {initials || "?"}
    </span>
  );
}
