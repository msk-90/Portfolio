import { CalendarDays, MapPin, BriefcaseBusiness } from "lucide-react"
import { PageMeta } from "../components/PageMeta"
import { experience } from "../data/experience"

export function Experience() {
  return (
    <>
      <PageMeta title="Experience" description="Suleman Khan's internship at Thunder Planet Technology in Rawalpindi." />
      <section className="page-hero"><div className="container"><p className="eyebrow">Experience</p><h1>Developing full-stack skills<br /><span>through industry experience.</span></h1><p className="page-lead">A two-month MERN Stack Development internship at Thunder Planet Technology in Rawalpindi.</p></div></section>
      <section className="section-block"><div className="container experience-page-layout"><div className="timeline-marker"><span /></div><article className="experience-detail-card">
        <div className="experience-card-top"><span className="detail-icon"><BriefcaseBusiness size={21} /></span><span className="duration-chip">{experience.duration}</span></div>
        <h2>{experience.role}</h2><h3>{experience.company}</h3>
        <div className="experience-facts"><span><MapPin size={16} />{experience.location}</span><span><CalendarDays size={16} />{experience.startDate} - {experience.endDate}</span></div>
        <p className="body-copy">{experience.description}</p>
      </article></div></section>
    </>
  )
}
