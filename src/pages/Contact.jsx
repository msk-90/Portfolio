import { useState } from "react"
import { ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react"
import { PageMeta } from "../components/PageMeta"
import { profile } from "../data/profile"

const contactEndpoint = import.meta.env.VITE_CONTACT_API_URL || ""

export function Contact() {
  const [messageStatus, setMessageStatus] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function submitForm(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const name = String(values.name || "").trim()
    const email = String(values.email || "").trim()
    const subject = String(values.subject || "").trim()
    const message = String(values.message || "").trim()
    if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessageStatus("Please enter a name, valid email, subject, and message.")
      return
    }

    if (!contactEndpoint) {
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setMessageStatus("No email service is connected. Your email application should open with the message ready to send.")
      return
    }

    setSubmitting(true)
    setMessageStatus("")
    try {
      const response = await fetch(contactEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, subject, message }) })
      if (!response.ok) throw new Error("Request failed")
      setMessageStatus("Your message was sent successfully.")
      form.reset()
    } catch {
      setMessageStatus("The message could not be sent. Please email me directly.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta title="Contact" description="Contact Suleman Khan about Full-Stack Development and MERN Stack internship opportunities." />
      <section className="page-hero"><div className="container"><p className="eyebrow">Contact</p><h1>Let&apos;s Build Something <span>Together.</span></h1><p className="page-lead">I&apos;m interested in Software Engineering Internship opportunities, professional collaborations, and exciting development projects.</p></div></section>
      <section className="section-block"><div className="container contact-page-grid">
        <div className="contact-details"><h2>Contact information</h2><a href={`mailto:${profile.email}`}><Mail /><span><b>Email</b>{profile.email}</span></a><a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone /><span><b>Phone</b>{profile.phone}</span></a><div><MapPin /><span><b>Location</b>{profile.location}</span></div><a href={profile.github} target="_blank" rel="noreferrer"><ExternalLink /><span><b>GitHub</b>github.com/msk-90</span></a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink /><span><b>LinkedIn</b>{profile.linkedin}</span></a>}</div>
        <form className="contact-form" onSubmit={submitForm}>
          <div className="form-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
          <label>Subject<input name="subject" required /></label><label>Message<textarea name="message" rows="6" required /></label>
          <button className="button button-primary" type="submit" disabled={submitting}><Send size={16} />{submitting ? "Sending..." : "Send Message"}</button>
          {messageStatus && <p className="form-message" role="status">{messageStatus}</p>}
          {!contactEndpoint && <p className="form-note">The form uses your email application because no backend or email service is configured.</p>}
        </form>
      </div></section>
    </>
  )
}
