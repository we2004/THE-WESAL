import StackedSectionTransition from "./components/StackedSectionTransition"
import IntroHero from "./sections/IntroHero"
import AboutSection from "./sections/AboutSection"
import ProjectsSection from "./sections/ProjectsSection"
import ArtisticInterlude from "./sections/ArtisticInterlude"
import SkillsSection from "./sections/SkillsSection"
import ExperienceSection from "./sections/ExperienceSection"
import ContactSection from "./sections/ContactSection"

function App() {
  return (
    <StackedSectionTransition
      sections={[
        { id: "hero", content: <IntroHero /> },
        { id: "about", content: <AboutSection /> },
        { id: "projects", content: <ProjectsSection /> },
        { id: "artistic-interlude", content: <ArtisticInterlude /> },
        { id: "skills", content: <SkillsSection /> },
        { id: "experience", content: <ExperienceSection /> },
        { id: "contact", content: <ContactSection /> }
      ]}
    />
  )
}

export default App
