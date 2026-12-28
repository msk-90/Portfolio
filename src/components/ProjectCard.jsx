import { ArrowUpRight, Code2 } from "lucide-react"
import { Link } from "react-router-dom"

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className="project-preview" aria-label={`View ${project.title} details`}>
        {project.screenshots?.[0] ? <img src={project.screenshots[0].src} alt={project.screenshots[0].alt || `${project.title} screenshot`} loading="lazy" /> : <><Code2 size={31} strokeWidth={1.5} /><span>{project.category}</span></>}
      </Link>
      <div className="project-card-body">
        <p className="project-category">{project.event || project.category}</p>
        <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="project-summary">{project.description}</p>
        <div className="tag-list">
          {project.technologies.slice(0, 4).map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        <div className="project-card-actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>View Details <ArrowUpRight size={15} /></Link>
          <div className="project-external-links">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>}
          </div>
        </div>
      </div>
    </article>
  )
}
