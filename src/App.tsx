import Atmosphere from './features/environment/Atmosphere';
import ThemeToggle from './components/ui/ThemeToggle';
import Hero from './sections/hero/Hero';
import Experience from './sections/experience/Experience';
import Bookshelf from './sections/bookshelf/Bookshelf';
import './App.css';

export default function App() {
  return <><Atmosphere /><main className="portfolio-page content-container">
    <header className="portfolio-header"><span className="mono chapter-label">第01話 — THE BEGINNING</span><ThemeToggle /></header>
    <Hero />
    <Experience />
    <section id="work" className="chapter-preview"><span className="mono chapter-label">第03話 — THE CREATIONS</span><h2>Built with curiosity.</h2><p>Selected work and experiments — coming next.</p></section>
    <Bookshelf />
  </main></>;
}
