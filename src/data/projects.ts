/// <reference types="vite/client" />

import type { Project, ProjectScreenshot } from "../types/projects"

const screenshotPaths = Object.keys(
  import.meta.glob("/public/images/projects/*/*")
)
  .filter((path) => /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(path))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))

function getScreenshots(folder: string, title: string): ProjectScreenshot[] {
  const folderPath = `/public/images/projects/${folder}/`

  return screenshotPaths
    .filter((path) => path.startsWith(folderPath))
    .map((path) => {
      const filename = path.slice(folderPath.length)
      const name = filename.replace(/\.[^.]+$/, "")
      const description = name
        .replace(/^\d+[-_\s]*/, "")
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
      const numericName = /^\d+$/.test(name) ? name : ""

      return {
        src: path.slice("/public".length),
        altText:
          description ||
          `${title} screenshot${numericName ? ` ${numericName}` : ""}`
      }
    })
}

export const projects: Project[] = [
  {
    id: "meproject",
    title: "MeProject",
    mainDescription:
      "A personal project management application designed to help individuals organize their projects, manage tasks, and track their progress in one dedicated workspace. It supports task prioritization, status tracking, notes, file attachments, and progress visualization, alongside account management and authentication.",
    secondDescription:
      "My focus was on developing the frontend using React and TypeScript, building reusable components, integrating REST APIs, and managing application state. The project allowed me to explore frontend architecture and the interaction between a modern frontend and a separately deployed backend.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "Day.js",
      "REST API",
      "JWT"
    ],
    category: "WEB APPLICATION",
    screenshots: getScreenshots("meproject", "MeProject"),
    githubUrl: "https://github.com/we2004/MeProject",
    liveDemoUrl: "https://me-project99-seven.vercel.app/"
  },
  {
    id: "pixiworld",
    title: "Pixi's World",
    mainDescription:
      "Developed collaboratively for a workshop, PIXI's World takes participants through different stages of software development using an interactive 3D character and immersive environments.",
    secondDescription:
      "I developed two chapters within PIXI's World: the home environment and the maze challenge. In the home chapter, I designed a 3D bedroom where users can make PIXI dance, jump and sleep with character animations and sound effects. For the maze chapter, I implemented an emergency scene and an interactive quiz-based challenge where participants help PIXI escape by answering software engineering questions to unlock gates and progress through the maze.",
    technologies: ["CSS", "JavaScript", "HTML", "Three.js", "WebGL"],
    category: "WEB APPLICATION",
    screenshots: getScreenshots("pixiworld", "PixiWorld"),
    githubUrl: "https://github.com/FarahJihad/pixis-world.git",
    liveDemoUrl: "https://pixiworld.gdguj.org/"
  },
  {
    id: "tasks-assigner",
    title: "TasksAssigner",
    mainDescription:
      "An AI agent that adds and organizes academic tasks in Notion through Telegram messages.",
    secondDescription:
      "By simply sending a natural-language message to a Telegram bot, an AI agent extracts relevant information, including the task, subject, dates, and optional notes, and automatically creates the corresponding entry in my Notion calendar. The workflow handles both individual dates and date ranges, returning a confirmation once the task has been successfully added.",
    technologies: ["n8n", "Telegram Bot", "Notion API", "AI"],
    category: "AUTOMATION",
    screenshots: getScreenshots("tasksassigner", "TasksAssigner"),
    projectPageUrl: "/projects/tasks-assigner"
  }
]
