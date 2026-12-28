import { useEffect, useState } from "react"
import { Menu, X, Download, Moon, Sun } from "lucide-react"
import { NavLink, Link, useLocation } from "react-router-dom"
import { profile } from "../data/profile"

const navItems = [
  ["/", "Home"],
  ["/about", "About"],
  ["/skills", "Skills"],
  ["/experience", "Experience"],
  ["/projects", "Projects"],
  ["/education", "Education"],
  ["/contact", "Contact"],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light")
  const location = useLocation()

  function toggleTheme() {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark"
      document.documentElement.dataset.theme = next
      try { window.localStorage.setItem("portfolio-theme", next) } catch {}
      const themeColor = document.querySelector('meta[name="theme-color"]')
      if (themeColor) themeColor.content = next === "dark" ? "#0b1220" : "#f8fafc"
      return next
    })
  }

  useEffect(() => {
    setOpen(false)
    document.body.style.overflow = ""
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="Suleman Khan home">
          <span className="brand-monogram">SK</span><span>Suleman Khan</span>
        </Link>
        <div className="desktop-nav">
          {navItems.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>
          ))}
          <a className="button button-primary nav-cv" href={profile.cvUrl} download="Suleman_Khan_CV.pdf"><Download size={15} /> Download CV</a>
        </div>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} aria-pressed={theme === "dark"}>
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-nav ${open ? "mobile-nav-open" : ""}`} aria-hidden={!open}>
        <div className="container mobile-nav-inner">
          {navItems.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>{label}</NavLink>
          ))}
          <a className="button button-primary mobile-cv" href={profile.cvUrl} download="Suleman_Khan_CV.pdf" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}><Download size={16} /> Download CV</a>
        </div>
      </div>
    </header>
  )
}
