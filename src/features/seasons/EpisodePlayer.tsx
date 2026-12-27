import { useEffect, useRef } from 'react';
import { useSeasonStore } from './seasonStore';
import { chapters } from './chapters';

/** A streaming-style bar: shows where you are and jumps between episodes. */
export default function EpisodePlayer({ current, onJump }: { current: number; onJump: (index: number) => void }) {
  const bar = useRef<HTMLElement>(null);
  const runner = useRef<HTMLDivElement>(null);
  const stamps = useSeasonStore(s => s.stamps);
  useEffect(() => {
    let still: number | undefined, last = scrollY;
    const update = () => {
      const tops = chapters.map(c => (document.getElementById(c.id)?.getBoundingClientRect().top ?? 0) + scrollY);
      const end = document.documentElement.scrollHeight - innerHeight;
      chapters.forEach((_, i) => {
        const from = i ? tops[i] - innerHeight * .5 : 0;
        const to = i < chapters.length - 1 ? tops[i + 1] - innerHeight * .5 : end;
        bar.current?.style.setProperty('--p' + i, String(Math.max(0, Math.min(1, (scrollY - from) / Math.max(1, to - from)))));
      });
      // Mini Bishal dribbles along the bar with the reader.
      const node = runner.current;
      if (!node) return;
      const all = Math.max(0, Math.min(1, scrollY / Math.max(1, end)));
      node.style.setProperty('--at', String(all));
      node.style.setProperty('--roll', `${all * 2400}deg`);
      if (scrollY !== last) { node.dataset.back = String(scrollY < last); node.dataset.running = 'true'; last = scrollY; }
      window.clearTimeout(still);
      still = window.setTimeout(() => { node.dataset.running = 'false'; }, 160);
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { window.clearTimeout(still); removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  return <nav ref={bar} className="player" aria-label="Episodes">
    <div className="runner-track" aria-hidden="true"><div ref={runner} className="runner"><img src={`${import.meta.env.BASE_URL}assets/character/avatar.png`} alt="" />
      <svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="15.500" fill="#fff" stroke="#14161f" strokeWidth="2.500" /><path d="M17 10L23.500 14.800L21 22.500H13L10.500 14.800ZM17 2V10M31 12L23.500 14.800M26 29L21 22.500M8 29L13 22.500M3 12L10.500 14.800" fill="#14161f" stroke="#14161f" strokeWidth="2.500" /></svg></div></div>
    <span className="player-now"><small>{chapters[current].episode}</small>{chapters[current].title}</span>
    <ol>{chapters.map((c, i) => <li key={c.id}>
      <button type="button" aria-label={c.title} title={c.title} aria-current={current === i ? 'step' : undefined} data-got={i > 0 && stamps.includes(c.season)} onClick={() => onJump(i)}>
        <span lang="ja">{c.kanji}</span><i style={{ transform: `scaleX(var(--p${i},0))` }} />
      </button></li>)}</ol>
  </nav>;
}
