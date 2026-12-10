import Atmosphere from './features/environment/Atmosphere';
import ThemeToggle from './components/ui/ThemeToggle';
import Hero from './sections/hero/Hero';
import Experience from './sections/experience/Experience';
import { KoiPond } from '@hxlfed/koipond';
import './App.css';

export default function App() {
  return <><Atmosphere /><main className="portfolio-page content-container">
    <header className="portfolio-header"><span className="mono chapter-label">第01話 — THE BEGINNING</span><ThemeToggle /></header>
    <Hero />
    <Experience />
    <section id="work" className="chapter-preview"><span className="mono chapter-label">第03話 — THE CREATIONS</span><h2>Built with curiosity.</h2><p>Selected work and experiments — coming next.</p></section>
    <section className="chapter-preview" aria-label="Koi pond experiment">
      <div style={{ height: 'clamp(300px, 55vw, 460px)', borderRadius: 16, overflow: 'hidden' }}>
        <KoiPond look="natural" fish={7} fishSize={0.15} pads={3} petals={8} minnows={2} rain={0.1} cursor={false} scrollCurrent={false} scale={0.8} />
      </div>
    </section>
  </main></>;
}
