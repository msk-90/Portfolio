import { BrowserRouter, Route, Routes } from "react-router-dom"
import { MainLayout } from "./layouts/MainLayout"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Skills } from "./pages/Skills"
import { Experience } from "./pages/Experience"
import { Projects } from "./pages/Projects"
import { ProjectDetails } from "./pages/ProjectDetails"
import { Education } from "./pages/Education"
import { Contact } from "./pages/Contact"
import { NotFound } from "./pages/NotFound"

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
