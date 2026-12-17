export default function DifficultyBadge({ level }) {
  return <span className={`difficulty ${String(level).toLowerCase()}`}>{level}</span>;
}
