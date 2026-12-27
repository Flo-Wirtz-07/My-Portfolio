import { useRef, useState } from 'react';
import Atmosphere from './features/environment/Atmosphere';
import EpisodePlayer from './features/seasons/EpisodePlayer';
import Eyecatch from './features/seasons/Eyecatch';
import { chapters } from './features/seasons/chapters';
import { useChapter } from './features/seasons/useChapter';
import ThemeToggle from './components/ui/ThemeToggle';
import Hero from './sections/hero/Hero';
import Experience from './sections/experience/Experience';
import Projects from './sections/projects/Projects';
import Activity from './sections/activity/Activity';
import Next from './sections/next/Next';
import './features/seasons/seasons.css';
import './App.css';

export default function App() {
  const current = useChapter();
  const [card, setCard] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  const jump = (index: number) => {
    const go = () => {
      const node = document.getElementById(chapters[index].id);
      if (index === 0) scrollTo({ top: 0, behavior: 'instant' });
      else node?.scrollIntoView({ behavior: 'instant' });
      node?.focus({ preventScroll: true });
    };
    timers.current.forEach(clearTimeout);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
    setCard(index);
    timers.current = [window.setTimeout(go, 440), window.setTimeout(() => setCard(null), 1000)];
  };

  return <><Atmosphere season={chapters[current].season} /><main className="portfolio-page content-container">
    <div id="beginning" tabIndex={-1} style={{ outline: 'none' }}>
      <header className="portfolio-header"><span className="mono chapter-label">第01話 — THE BEGINNING</span><ThemeToggle /></header>
      <Hero />
    </div>
    <div id="work" className="season" data-kanji="夏" tabIndex={-1}><Projects /></div>
    <div id="experience" className="season" data-kanji="秋" tabIndex={-1}><Experience /></div>
    <div id="activity" className="season" data-kanji="冬" tabIndex={-1}><Activity /></div>
    <div id="next" className="season" data-kanji="春" tabIndex={-1}><Next /></div>
  </main><EpisodePlayer current={current} onJump={jump} /><Eyecatch index={card} /></>;
}
