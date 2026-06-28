import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Navbar } from "./sections/Navbar";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Stats } from "./sections/Stats";

function App() {
  return (
    <main className="relative mx-auto max-w-7xl">
      <Navbar />

      <Hero />
      <About />
      <Services />
      <Projects />
      <Stats />
      <Experience />
      <Contact />

      <Footer />
    </main>
  );
}

export default App;
