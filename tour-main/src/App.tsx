import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Tours from "./components/Tours";
import HammamExperience from "./components/HammamExperience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useLanguage } from "./i18n";

export default function App() {
  const { dir } = useLanguage();

  return (
    <div className="min-h-screen bg-sand-50" dir={dir}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Tours />
        <HammamExperience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
