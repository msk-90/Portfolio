import { Braces, Code2, Database, Server, Wrench } from "lucide-react"

export const skillGroups = [
  {
    name: "Frontend Development",
    icon: Code2,
    description: "Build responsive interfaces with core web technologies and modern React tools.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Responsive Web Design", "UI/UX Design"],
  },
  {
    name: "Backend Development",
    icon: Server,
    description: "Create server-side application workflows and REST APIs with JavaScript tools.",
    skills: ["Node.js", "Express.js", "REST API Development", "Backend Application Development", "Server-side JavaScript"],
  },
  {
    name: "Database Management",
    icon: Database,
    description: "Work with application data, database integration, and CRUD operations.",
    skills: ["MongoDB", "Database Integration", "CRUD Operations"],
  },
  {
    name: "Programming Languages",
    icon: Braces,
    description: "Languages used across web development and computer science study.",
    skills: ["JavaScript", "Python"],
  },
  {
    name: "Development Tools",
    icon: Wrench,
    description: "Tools for source control, frontend builds, and everyday development.",
    skills: ["Git", "GitHub", "Vite", "VS Code"],
  },
]

export const mernStack = [
  { name: "MongoDB", role: "Database", mark: "M" },
  { name: "Express.js", role: "Backend framework", mark: "E" },
  { name: "React.js", role: "Frontend library", mark: "R" },
  { name: "Node.js", role: "Runtime environment", mark: "N" },
]
