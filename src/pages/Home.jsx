import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Download } from "lucide-react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { ButtonLink } from "../components/Button"
import { ProjectCard } from "../components/ProjectCard"
import { SectionHeading } from "../components/SectionHeading"
import { experience } from "../data/experience"
import { profile } from "../data/profile"
import { projects } from "../data/projects"
import { mernStack } from "../data/skills"
import { TechnologyCard } from "../components/TechnologyCard"

const technologies = ["MongoDB", "Express.js", "React.js", "Node.js"]

export function Home() {
  return (
    <>
      <PageMeta title="Home" description="Meet Suleman Khan, a Computer Science student and Full-Stack MERN Developer seeking development internship opportunities." />
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="availability"><i /> Open to MERN Stack / Full-Stack Development Internships</span>
            <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>Hi, I&apos;m <span>Suleman Khan.</span></motion.h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-tagline">{profile.tagline}</p>
            <p className="hero-intro">I&apos;m a Computer Science student building responsive web applications with React, Node.js, Express, and MongoDB. I enjoy connecting clear interfaces with practical backend workflows.</p>
            <div className="hero-actions">
              <ButtonLink to="/projects">View My Projects <ArrowRight size={17} /></ButtonLink>
              <a className="button button-outline" href={profile.cvUrl} download="Suleman_Khan_CV.pdf"><Download size={16} /> Download CV</a>
              <ButtonLink to="/contact" variant="outline">Contact Me <ArrowUpRight size={16} /></ButtonLink>
            </div>
            <div className="hero-tech" aria-label="Technology highlights">{technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
          </div>
          <motion.div className="portrait-frame" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .35 }}>
            <img src={profile.portrait} alt="Portrait of Suleman Khan" width="440" height="440" fetchPriority="high" />
            <div className="portrait-caption"><span className="portrait-caption-icon">SK</span><span><b>Suleman Khan</b><small>Full-Stack Developer</small></span></div>
          </motion.div>
        </div>
      </section>

      <section className="mern-strip"><div className="container"><div className="mern-strip-heading"><p className="eyebrow">The stack I’m focused on</p><h2>MERN Stack</h2></div><div className="mern-stack-grid">{mernStack.map((technology) => <TechnologyCard key={technology.name} technology={technology} />)}</div></div></section>

      <section className="section-block home-intro-section">
        <div className="container home-intro-grid">
          <div><p className="eyebrow">A little about me</p><h2>Learning, building, and growing through software.</h2></div>
          <div><p className="body-copy">I study Computer Science at AWKUM and enjoy frontend development and practical software projects. My experience includes a two-month internship and participation in two hackathons.</p><Link to="/about" className="text-link">More about me <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section-block section-tint">
        <div className="container">
          <SectionHeading eyebrow="Selected work" title="Projects" description="Explore my AI-assisted engineering work, competitor intelligence platform, and recruitment application." />
          <div className="project-grid project-grid-home">{projects.slice(0, 3).map((project) => <ProjectCard project={project} key={project.slug} />)}</div>
          <div className="section-action"><ButtonLink to="/projects" variant="outline">Explore all projects <ArrowRight size={16} /></ButtonLink></div>
        </div>
      </section>

      <section className="section-block">
        <div className="container home-experience">
          <div><p className="eyebrow">Professional experience</p><h2>{experience.role}</h2><p className="body-copy">{experience.company} · {experience.duration}</p></div>
          <div className="experience-preview-icon"><BriefcaseBusiness size={23} /></div>
          <Link className="text-link" to="/experience">View experience <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta-inner"><div><p className="eyebrow">Get in touch</p><h2>Let&apos;s build something together.</h2></div><ButtonLink to="/contact">Contact Me <ArrowRight size={16} /></ButtonLink></div>
      </section>
    </>
  )
}
