import { Separator } from "./components/ui/separator"
import Contact from "./sections/Contact"
import Experience from "./sections/Experience"
import Footer from "./sections/Footer"
import Header from "./sections/Header"
import Hero from "./sections/Hero"
import Proyects from "./sections/Proyects"

function App() {

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <Header />
      <Hero />
      <Experience />
      <Proyects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

