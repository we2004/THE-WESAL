import type { Project } from "../types/projects"

export const projects: Project[] = [
  {
    id: "meproject",
    title: "MeProject",
    description:
      "A project management application for creating and managing projects, tasks, notes, and attachments.",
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
    screenshots: [
      {
        src: "/images/projects/meproject/01.png",
        altText: "MeProject dashboard with task totals and upcoming projects"
      },
      {
        src: "/images/projects/meproject/02.png",
        altText: "MeProject task list with status and priority filters"
      },
      {
        src: "/images/projects/meproject/03.png",
        altText: "MeProject attachments page with uploaded images"
      }
    ],
    githubUrl: "https://github.com/we2004/MeProject",
    liveDemoUrl: "https://me-project99-seven.vercel.app/"
  },
  {
    id: "tasks-assigner",
    title: "Tasks Assigner",
    description:
      "An AI agent that adds and organizes academic tasks in Notion through Telegram messages.",
    technologies: ["n8n", "Telegram Bot", "Notion API", "AI"],
    category: "AUTOMATION",
    screenshots: [
      {
        src: "/images/projects/tasksassigner/01.png",
        altText: "n8n workflow connecting Telegram, AI, and Notion"
      }
    ],
    projectPageUrl: "/projects/tasks-assigner"
  },
  {
    id: "movie-explorer",
    title: "Movie Explorer",
    description:
      "A responsive movie discovery application using vanilla JavaScript to fetch and display real-time movie data from the TMDb API.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "WEB APPLICATION",
    screenshots: [
      {
        src: "/images/projects/movieexplorer/01.png",
        altText: "Movie Explorer homepage showing films by genre"
      },
      {
        src: "/images/projects/movieexplorer/02.png",
        altText: "Movie Explorer details page with film synopsis and cast"
      },
      {
        src: "/images/projects/movieexplorer/03.png",
        altText: "Movie Explorer search results for Spirited Away"
      }
    ],
    githubUrl: "https://github.com/we2004/movie-explorer",
    liveDemoUrl: "https://movie-w-explorer.netlify.app/"
  }
]
