type SkillColor =
  | "deep-slate"
  | "warm-ivory"
  | "earth-shadow"
  | "burnt-ochre"
  | "dusty-blue"
  | "warm-earth"

export type Skill = {
  name: string
  mark: { icon: string } | { text: string }
  colors: [background: SkillColor, foreground: "deep-slate" | "warm-ivory"]
}

export const skillCategories: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        mark: { icon: "react" },
        colors: ["deep-slate", "warm-ivory"]
      },
      {
        name: "TypeScript",
        mark: { icon: "typescript" },
        colors: ["earth-shadow", "warm-ivory"]
      },
      {
        name: "JavaScript",
        mark: { icon: "javascript" },
        colors: ["dusty-blue", "deep-slate"]
      },
      {
        name: "HTML",
        mark: { icon: "html5" },
        colors: ["burnt-ochre", "warm-ivory"]
      },
      {
        name: "CSS",
        mark: { icon: "css3" },
        colors: ["deep-slate", "warm-ivory"]
      },
      {
        name: "Tailwind CSS",
        mark: { icon: "tailwindcss" },
        colors: ["warm-earth", "deep-slate"]
      }
    ]
  },
  {
    title: "Design & Automation",
    skills: [
      {
        name: "Figma",
        mark: { icon: "figma" },
        colors: ["dusty-blue", "deep-slate"]
      },
      {
        name: "n8n",
        mark: { icon: "n8n" },
        colors: ["deep-slate", "warm-ivory"]
      }
    ]
  },
  {
    title: "Version Control",
    skills: [
      {
        name: "Git",
        mark: { icon: "git" },
        colors: ["burnt-ochre", "warm-ivory"]
      },
      {
        name: "GitHub",
        mark: { icon: "github" },
        colors: ["deep-slate", "warm-ivory"]
      }
    ]
  }
]
