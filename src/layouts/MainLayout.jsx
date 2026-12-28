import { Outlet } from "react-router-dom"
import { Navbar } from "../components/Navbar"
import { Footer } from "../components/Footer"
import { WhatsAppButton } from "../components/WhatsAppButton"

export function MainLayout() {
  return <><Navbar /><main id="main-content"><Outlet /></main><Footer /><WhatsAppButton /></>
}
