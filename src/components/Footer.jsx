import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { profile } from "../data/profile"

const footerLinks = [
  ["/about", "About"], ["/skills", "Skills"], ["/experience", "Experience"],
  ["/projects", "Projects"], ["/education", "Education"], ["/contact", "Contact"],
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-top">
          <Link to="/" className="brand footer-brand"><span className="brand-monogram">SK</span><span>Suleman Khan<small>{profile.role}</small></span></Link>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <button className="back-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={17} /></button>
        </div>
        <div className="footer-bottom">
          <a href={`mailto:${profile.email}`}><Mail size={15} />{profile.email}</a>
          <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={15} />{profile.phone}</a>
          <span><MapPin size={15} />{profile.location}</span>
          <a href={profile.github} target="_blank" rel="noreferrer"><ExternalLink size={15} />GitHub</a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
        <p className="copyright">© {new Date().getFullYear()} Suleman Khan. All rights reserved.</p>
      </div>
    </footer>
  )
}
