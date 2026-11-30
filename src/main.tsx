import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"

// Establish the Hero position before any section layout effects create triggers.
window.scrollTo({ top: 0, left: 0, behavior: "instant" })

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
