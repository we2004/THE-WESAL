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
  rotation: number
}

export const skillCategories: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        mark: { icon: "react" },
        colors: ["deep-slate", "warm-ivory"],
        rotation: -7
      },
      {
        name: "TypeScript",
        mark: { icon: "typescript" },
        colors: ["earth-shadow", "warm-ivory"],
        rotation: 6
      },
      {
        name: "JavaScript",
        mark: { icon: "javascript" },
        colors: ["warm-ivory", "deep-slate"],
        rotation: -5
      },
      {
        name: "HTML",
        mark: { icon: "html5" },
        colors: ["burnt-ochre", "warm-ivory"],
        rotation: 7
      },
      {
        name: "CSS",
        mark: { icon: "css3" },
        colors: ["deep-slate", "warm-ivory"],
        rotation: -6
      },
      {
        name: "Tailwind CSS",
        mark: { icon: "tailwindcss" },
        colors: ["warm-earth", "deep-slate"],
        rotation: 4
      }
    ]
  },
  {
    title: "Data & Integration",
    skills: [
      {
        name: "SQL",
        mark: { icon: "database" },
        colors: ["earth-shadow", "warm-ivory"],
        rotation: -3
      },
      {
        name: "REST APIs",
        mark: { text: "API" },
        colors: ["warm-ivory", "deep-slate"],
        rotation: 5
      }
    ]
  },
  {
    title: "Design & Automation",
    skills: [
      {
        name: "Figma",
        mark: { icon: "figma" },
        colors: ["warm-ivory", "deep-slate"],
        rotation: -6
      },
      {
        name: "n8n",
        mark: { icon: "n8n" },
        colors: ["deep-slate", "warm-ivory"],
        rotation: -5
      }
    ]
  },
  {
    title: "Version Control",
    skills: [
      {
        name: "Git",
        mark: { icon: "git" },
        colors: ["burnt-ochre", "warm-ivory"],
        rotation: -7
      },
      {
        name: "GitHub",
        mark: { icon: "github" },
        colors: ["deep-slate", "warm-ivory"],
        rotation: 6
      }
    ]
  }
]
