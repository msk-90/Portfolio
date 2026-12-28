import { Braces, Code2, Database, Server, Wrench } from "lucide-react"

export const skillGroups = [
  {
    name: "Frontend Development",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Responsive Web Design", "UI/UX Design"],
  },
  {
    name: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST API Development", "Backend Application Development", "Server-side JavaScript"],
  },
  {
    name: "Database Management",
    icon: Database,
    skills: ["MongoDB", "Database Integration", "CRUD Operations"],
  },
  {
    name: "Programming Languages",
    icon: Braces,
    skills: ["JavaScript", "Python"],
  },
  {
    name: "Development Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Vite", "VS Code"],
  },
]

export const mernStack = [
  { name: "MongoDB", role: "Database", mark: "M" },
  { name: "Express.js", role: "Backend framework", mark: "E" },
  { name: "React.js", role: "Frontend library", mark: "R" },
  { name: "Node.js", role: "Runtime environment", mark: "N" },
]
