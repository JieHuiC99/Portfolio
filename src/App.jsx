import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Honours from "./components/Honours";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SpaceBackground from "./components/space/SpaceBackground";
import useSmoothScroll from "./hooks/useSmoothScroll";
import useReducedMotionPref from "./hooks/useReducedMotionPref";

export default function App() {
  const reduce = useReducedMotionPref();
  useSmoothScroll(!reduce);

  return (
    <div className="relative min-h-screen w-full text-gray-100 font-sans flex flex-col">
      <SpaceBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Honours />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
