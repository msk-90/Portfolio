import { ArrowRight, BookOpen, Code2, Database, Server, Target, Trophy } from "lucide-react"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { SectionHeading } from "../components/SectionHeading"
import { education } from "../data/education"
import { profile } from "../data/profile"

export function About() {
  return (
    <>
      <PageMeta title="About" description="Learn about Suleman Khan, his Computer Science studies, software interests, internship, and hackathon participation." />
      <section className="page-hero"><div className="container"><p className="eyebrow">About me</p><h1>Full-Stack Developer.<br /><span>Computer Science student.</span></h1><p className="page-lead">Developing my skills across modern web applications and the MERN Stack.</p></div></section>
      <section className="section-block"><div className="container about-layout">
        <div className="about-photo"><img src={profile.portrait} alt="Suleman Khan" width="440" height="440" loading="lazy" /></div>
        <div className="about-story"><SectionHeading eyebrow="Professional introduction" title="Hello, I’m Suleman." /><p className="body-copy">{profile.bio}</p><a className="button button-outline" href={profile.cvUrl} download="Suleman_Khan_CV.pdf">Download CV <ArrowRight size={16} /></a></div>
      </div></section>
      <section className="section-block section-tint"><div className="container"><SectionHeading eyebrow="What motivates me" title="Interests and goals" description="My current direction as a Computer Science student and developer." /><div className="feature-grid">
        <article className="feature-card"><Code2 /><h2>Frontend development</h2><p>I build responsive interfaces with React, JavaScript, and Tailwind CSS, with attention to clear navigation and useful page layouts.</p></article>
        <article className="feature-card"><Server /><h2>Backend development</h2><p>I work with Node.js and Express to connect application interfaces to REST APIs and server-side workflows.</p></article>
        <article className="feature-card"><Database /><h2>Database management</h2><p>I use MongoDB for application data, including users, jobs, applications, and other connected records.</p></article>
        <article className="feature-card"><BookOpen /><h2>Academic background</h2><p>{education.degree} at {education.institution}. Currently in my {education.currentStatus}.</p></article>
        <article className="feature-card"><Trophy /><h2>Internship and hackathons</h2><p>I completed a two-month MERN Stack Development internship and participated in the All Pakistan Ogora AWKUM and OloStep hackathons.</p></article>
        <article className="feature-card"><Target /><h2>Career goal</h2><p>I&apos;m working toward a software engineering career, building reliable applications and growing through collaborative product work.</p></article>
      </div></div></section>
      <section className="section-block"><div className="container inline-cta"><div><p className="eyebrow">Next</p><h2>Explore the skills I’m developing.</h2></div><Link className="text-link" to="/skills">View skills <ArrowRight size={16} /></Link></div></section>
    </>
  )
}
