import StackedSectionTransition from "./components/StackedSectionTransition"
import IntroHero from "./sections/IntroHero"
import AboutSection from "./sections/AboutSection"

function App() {
  return (
    <StackedSectionTransition
      outgoing={<IntroHero />}
      incoming={<AboutSection />}
    />
  )
}

export default App
