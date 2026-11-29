import StackedSectionTransition from "./components/StackedSectionTransition"
import IntroHero from "./sections/IntroHero"
import AboutSection from "./sections/AboutSection"
import ProjectsSection from "./sections/ProjectsSection"

function App() {
  return (
    <StackedSectionTransition
      outgoing={<IntroHero />}
      incoming={
        <StackedSectionTransition
          outgoing={<AboutSection />}
          incoming={<ProjectsSection />}
          coverAfterOutgoingAnimation
        />
      }
    />
  )
}

export default App
