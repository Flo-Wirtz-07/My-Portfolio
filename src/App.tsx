import Atmosphere from './features/environment/Atmosphere';
import ThemeToggle from './components/ui/ThemeToggle';
import Hero from './sections/hero/Hero';
import Experience from './sections/experience/Experience';
import Projects from './sections/projects/Projects';
import Activity from './sections/activity/Activity';
import './App.css';

export default function App() {
  return <><Atmosphere /><main className="portfolio-page content-container">
    <header className="portfolio-header"><span className="mono chapter-label">第01話 — THE BEGINNING</span><ThemeToggle /></header>
    <Hero />
    <Projects />
    <Experience />
    <Activity />
  </main></>;
}
