export default function SkillBadge({ name, icon }) {
  return (
    <span className="tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {icon && <span>{icon}</span>}
      {name}
    </span>
  );
}
