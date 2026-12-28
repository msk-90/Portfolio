import { PageMeta } from "../components/PageMeta"
import { ProjectCard } from "../components/ProjectCard"
import { SectionHeading } from "../components/SectionHeading"
import { projects } from "../data/projects"

export function Projects() {
  return (
    <>
      <PageMeta title="Projects" description="Explore Suleman Khan's software projects, implementation details, technologies, and source repositories." />
      <section className="page-hero"><div className="container"><p className="eyebrow">Projects</p><h1>Software projects built to <span>solve practical problems.</span></h1><p className="page-lead">Explore full-stack applications, AI-assisted engineering work, and web projects, with implementation notes and source links where available.</p></div></section>
      <section className="section-block"><div className="container"><SectionHeading eyebrow="Project gallery" title="Selected work" description="Open a project to see its purpose, architecture, features, and technology choices." /><div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></div></section>
    </>
  )
}
