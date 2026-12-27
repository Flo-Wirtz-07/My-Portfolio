import { useRef, useState } from 'react';
import Atmosphere from './features/environment/Atmosphere';
import EpisodePlayer from './features/seasons/EpisodePlayer';
import Eyecatch from './features/seasons/Eyecatch';
import SoundToggle from './features/seasons/SoundToggle';
import Stamp from './features/seasons/Stamp';
import StampCard from './features/seasons/StampCard';
import TodayInJapan from './features/seasons/TodayInJapan';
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
      <header className="portfolio-header"><span className="mono chapter-label">第01話 — THE BEGINNING</span><span className="header-tools"><SoundToggle season={chapters[current].season} /><ThemeToggle /></span></header>
      <Hero />
      <TodayInJapan />
    </div>
    <div id="work" className="season" tabIndex={-1}><Stamp season="summer" kanji="夏" /><Projects /></div>
    <div id="experience" className="season" tabIndex={-1}><Stamp season="autumn" kanji="秋" /><Experience /></div>
    <div id="activity" className="season" tabIndex={-1}><Stamp season="winter" kanji="冬" /><Activity /></div>
    <div id="next" className="season" tabIndex={-1}><Stamp season="spring" kanji="春" /><Next><StampCard onJump={jump} /></Next></div>
  </main><EpisodePlayer current={current} onJump={jump} /><Eyecatch index={card} /></>;
}
