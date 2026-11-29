import StackedSectionTransition from "./components/StackedSectionTransition"
import IntroHero from "./sections/IntroHero"
import AboutSection from "./sections/AboutSection"
import ProjectsSection from "./sections/ProjectsSection"

function App() {
  return (
    <StackedSectionTransition
      sections={[
        { id: "hero", content: <IntroHero /> },
        { id: "about", content: <AboutSection /> },
        { id: "projects", content: <ProjectsSection /> }
      ]}
    />
  )
}

export default App
