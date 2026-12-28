import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { Link, Navigate, useParams } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { projects } from "../data/projects"

function DetailBlock({ title, value }) {
  if (!value) return null
  return <section className="detail-block"><h2>{title}</h2><p>{value}</p></section>
}

export function ProjectDetails() {
  const { slug } = useParams()
  const index = projects.findIndex((item) => item.slug === slug)
  if (index < 0) return <Navigate to="/404" replace />

  const project = projects[index]
  const previous = projects[index - 1]
  const next = projects[index + 1]
  return (
    <>
      <PageMeta title={project.title} description={project.description} />
      <section className="page-hero project-detail-hero"><div className="container"><Link className="back-link" to="/projects"><ArrowLeft size={15} /> Back to Projects</Link><p className="eyebrow">{project.event || project.category}</p><h1>{project.title}</h1><p className="page-lead">{project.description}</p></div></section>
      <section className="section-block"><div className="container project-detail-layout">
        <div className="project-detail-main">
          {project.screenshots.length > 0 && <div className="project-detail-preview">{project.screenshots.map((screenshot) => <figure key={screenshot.src}><img src={screenshot.src} alt={screenshot.alt || `${project.title} screenshot`} /><figcaption>{screenshot.caption}</figcaption></figure>)}</div>}
          <DetailBlock title="Project overview" value={project.overview} />
          {(project.problem || project.solution) && <div className="detail-columns"><DetailBlock title="Problem" value={project.problem} /><DetailBlock title="Solution" value={project.solution} /></div>}
          <DetailBlock title="Project architecture" value={project.architecture} />
          <DetailBlock title="Frontend architecture" value={project.frontendArchitecture} />
          <DetailBlock title="Backend architecture" value={project.backendArchitecture} />
          <DetailBlock title="Database design" value={project.databaseDesign} />
          {project.features.length > 0 && <section className="detail-block"><h2>Features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>}
          <DetailBlock title="AI integration" value={project.aiIntegration} />
        </div>
        <aside className="project-detail-aside">
          <p className="eyebrow">Project information</p><h2>{project.category}</h2>
          {project.technologies.length > 0 && <div className="detail-block"><h3>Technologies</h3><div className="tag-list">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div></div>}
          {(project.github || project.demo) && <div className="detail-actions">{project.github && <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={15} /></a>}{project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15} /></a>}</div>}
        </aside>
      </div></section>
      <nav className="project-pager container" aria-label="Project navigation">
        {previous ? <Link to={`/projects/${previous.slug}`}><small>Previous project</small><span><ArrowLeft size={15} />{previous.title}</span></Link> : <span />}
        {next ? <Link to={`/projects/${next.slug}`}><small>Next project</small><span>{next.title}<ArrowRight size={15} /></span></Link> : <span />}
      </nav>
    </>
  )
}
