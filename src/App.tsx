import StackedSectionTransition from "./components/StackedSectionTransition"
import IntroHero from "./sections/IntroHero"
import AboutSection from "./sections/AboutSection"
import ProjectsSection from "./sections/ProjectsSection"
import ArtisticInterlude from "./sections/ArtisticInterlude"

function App() {
  return (
    <StackedSectionTransition
      sections={[
        { id: "hero", content: <IntroHero /> },
        { id: "about", content: <AboutSection /> },
        { id: "projects", content: <ProjectsSection /> },
        { id: "artistic-interlude", content: <ArtisticInterlude /> }
      ]}
    />
  )
}

export default App
