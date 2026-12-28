import { useEffect } from "react"

export function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | Suleman Khan` : "Suleman Khan | Full-Stack Developer"
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement("meta")
      meta.name = "description"
      document.head.append(meta)
    }
    meta.content = description || "Suleman Khan, Computer Science student and Full-Stack Developer seeking Software Engineering Internship opportunities."
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [title, description])
  return null
}
