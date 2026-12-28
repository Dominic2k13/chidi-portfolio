import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClassProfile from './components/ClassProfile';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <ClassProfile />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
