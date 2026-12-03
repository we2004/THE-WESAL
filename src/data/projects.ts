/// <reference types="vite/client" />

import type { Project, ProjectScreenshot } from "../types/projects"

const screenshotPaths = Object.keys(
  import.meta.glob("/public/images/projects/*/*")
)
  .filter((path) => /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(path))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))

function getScreenshots(
  folder: string,
  title: string,
  descriptions: Record<string, string>
): ProjectScreenshot[] {
  const folderPath = `/public/images/projects/${folder}/`

  return screenshotPaths
    .filter((path) => path.startsWith(folderPath))
    .map((path, index) => ({
      src: path.slice("/public".length),
      altText:
        descriptions[path.slice(folderPath.length)] ??
        `${title} screenshot ${index + 1}`
    }))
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
    screenshots: getScreenshots("meproject", "MeProject", {
      "01.png": "MeProject dashboard with task totals and upcoming projects",
      "02.png": "MeProject task list with status and priority filters",
      "03.png": "MeProject attachments page with uploaded images"
    }),
    githubUrl: "https://github.com/we2004/MeProject",
    liveDemoUrl: "https://me-project99-seven.vercel.app/"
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
    screenshots: getScreenshots("tasksassigner", "TasksAssigner", {
      "01.png": "n8n workflow connecting Telegram, AI, and Notion"
    }),
    projectPageUrl: "/projects/tasks-assigner"
  },
  {
    id: "movie-explorer",
    title: "Movie Explorer",
    mainDescription:
      "A responsive movie discovery application using vanilla JavaScript to fetch and display real-time movie data from the TMDb API.",
    secondDescription:
      "Integrated with The Movie Database (TMDb) API, the application retrieves dynamic movie information, including posters, release dates, ratings, descriptions, genres, and cast details. Built entirely with vanilla JavaScript, HTML, and CSS, this project was an opportunity to explore asynchronous data fetching, dynamic DOM manipulation, API integration, and responsive interface development.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "WEB APPLICATION",
    screenshots: getScreenshots("movieexplorer", "Movie Explorer", {
      "01.png": "Movie Explorer homepage showing films by genre",
      "02.png": "Movie Explorer details page with film synopsis and cast",
      "03.png": "Movie Explorer search results for Spirited Away"
    }),
    githubUrl: "https://github.com/we2004/movie-explorer",
    liveDemoUrl: "https://movie-w-explorer.netlify.app/"
  }
]
