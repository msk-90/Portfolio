import { BookOpen, Languages, MapPin, Trophy } from "lucide-react"
import { PageMeta } from "../components/PageMeta"
import { SectionHeading } from "../components/SectionHeading"
import { education, hackathons, languages } from "../data/education"

export function Education() {
  return (
    <>
      <PageMeta title="Education and Achievements" description="Education, hackathon participation, and languages for Suleman Khan." />
      <section className="page-hero"><div className="container"><p className="eyebrow">Education & achievements</p><h1>Academic background and <span>participation.</span></h1><p className="page-lead">My current studies, hackathon participation, and languages.</p></div></section>
      <section className="section-block"><div className="container education-grid">
        <article className="education-card"><span className="feature-icon"><BookOpen size={21} /></span><p className="eyebrow">Education</p><h2>{education.degree}</h2><h3>{education.institution}</h3><div className="education-facts"><span>{education.period}</span><span>{education.currentStatus}</span><span><MapPin size={15} />{education.location}</span></div></article>
        <section className="achievement-panel"><SectionHeading eyebrow="Participation" title="Hackathons" /><div className="achievement-list">{hackathons.map((item) => <article className="achievement-item" key={item.name}><span className="feature-icon"><Trophy size={19} /></span><div><h3>{item.name}</h3><p>{item.description}</p></div></article>)}</div></section>
        <section className="languages-panel"><SectionHeading eyebrow="Languages" title="Languages I speak" /><div className="language-list">{languages.map((language) => <span className="language-pill" key={language}><Languages size={15} />{language}</span>)}</div></section>
      </div></section>
    </>
  )
}
