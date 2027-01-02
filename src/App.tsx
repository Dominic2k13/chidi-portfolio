import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Teaching from './components/Teaching';
import Fitness from './components/Fitness';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, choice, setChoice } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#projects">Skip to projects</a>
      <Navbar theme={theme} onThemeChange={setChoice} />
      <main>
        <Hero />
        <Projects />
        <Teaching />
        <Fitness />
        <Experience />
        <About />
      </main>
      <Contact choice={choice} onThemeChange={setChoice} />
    </MotionConfig>
  );
}
