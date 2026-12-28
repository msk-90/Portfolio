import { MessageCircle, Phone } from "lucide-react"
import { profile } from "../data/profile"

export function WhatsAppButton() {
  const number = profile.phone.replace(/\D/g, "")
  const message = encodeURIComponent(`Hi ${profile.name}, I found your portfolio and would like to connect.`)

  return (
    <a
      className="whatsapp-button"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${profile.name} on WhatsApp`}
      title="Chat on WhatsApp"
    >
      <span className="whatsapp-icon" aria-hidden="true"><MessageCircle size={25} strokeWidth={2.2} /><Phone size={12} strokeWidth={2.6} /></span>
      <span>WhatsApp</span>
    </a>
  )
}
