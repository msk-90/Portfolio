export function SkillCard({ group }) {
  const Icon = group.icon
  return (
    <article className="skill-card">
      <div className="skill-card-heading"><span className="skill-icon"><Icon size={20} /></span><h2>{group.name}</h2></div>
      <p className="skill-card-description">{group.description}</p>
      <div className="tag-list">{group.skills.map((skill) => <span key={skill} className="tag">{skill}</span>)}</div>
    </article>
  )
}
