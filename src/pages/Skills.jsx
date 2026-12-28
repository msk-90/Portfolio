import { PageMeta } from "../components/PageMeta"
import { SectionHeading } from "../components/SectionHeading"
import { SkillCard } from "../components/SkillCard"
import { TechnologyCard } from "../components/TechnologyCard"
import { mernStack, skillGroups } from "../data/skills"

export function Skills() {
  return (
    <>
      <PageMeta title="Skills" description="Browse Suleman Khan's frontend, programming, development tools, and design skills." />
      <section className="page-hero"><div className="container"><p className="eyebrow">Technical skills</p><h1>Tools I use to <span>build and learn.</span></h1><p className="page-lead">My skills across frontend interfaces, backend APIs, databases, programming, and developer tools.</p></div></section>
      <section className="section-block section-tint"><div className="container"><SectionHeading eyebrow="Full-Stack focus" title="The MERN Stack" description="MongoDB, Express.js, React.js, and Node.js across database, server, and interface layers." /><div className="mern-stack-grid">{mernStack.map((technology) => <TechnologyCard key={technology.name} technology={technology} />)}</div></div></section>
      <section className="section-block"><div className="container"><SectionHeading eyebrow="Skill groups" title="Technical skills" description="Grouped by development area. No proficiency scores or progress bars." /><div className="skills-grid">{skillGroups.map((group) => <SkillCard key={group.name} group={group} />)}</div></div></section>
      <section className="section-block section-tint"><div className="container skill-note"><p className="eyebrow">How I approach skills</p><h2>Growing through study and practice.</h2><p className="body-copy">I’m continuing to develop these skills through my Computer Science studies and software projects.</p></div></section>
    </>
  )
}
