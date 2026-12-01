export type ProjectScreenshot = {
  src: string
  altText: string
}

export type Project = {
  id: string
  title: string
  mainDescription: string
  secondDescription: string
  technologies: string[]
  category: string
  screenshots: ProjectScreenshot[]
  githubUrl?: string
  liveDemoUrl?: string
  projectPageUrl?: string
}
