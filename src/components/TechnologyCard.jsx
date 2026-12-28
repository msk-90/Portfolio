export function TechnologyCard({ technology }) {
  return (
    <article className={`technology-card technology-card-${technology.mark.toLowerCase()}`}>
      <span className="technology-mark" aria-hidden="true">{technology.mark}</span>
      <div><h3>{technology.name}</h3><p>{technology.role}</p></div>
    </article>
  )
}
