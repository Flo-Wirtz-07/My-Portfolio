import { useEffect, useRef } from 'react';
import { chapters } from './chapters';

/** A streaming-style bar: shows where you are and jumps between episodes. */
export default function EpisodePlayer({ current, onJump }: { current: number; onJump: (index: number) => void }) {
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => {
      const tops = chapters.map(c => (document.getElementById(c.id)?.getBoundingClientRect().top ?? 0) + scrollY);
      const end = document.documentElement.scrollHeight - innerHeight;
      chapters.forEach((_, i) => {
        const from = i ? tops[i] - innerHeight * .5 : 0;
        const to = i < chapters.length - 1 ? tops[i + 1] - innerHeight * .5 : end;
        bar.current?.style.setProperty('--p' + i, String(Math.max(0, Math.min(1, (scrollY - from) / Math.max(1, to - from)))));
      });
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update); };
  }, []);
  return <nav ref={bar} className="player" aria-label="Episodes">
    <span className="player-now"><small>{chapters[current].episode}</small>{chapters[current].title}</span>
    <ol>{chapters.map((c, i) => <li key={c.id}>
      <button type="button" aria-label={c.title} title={c.title} aria-current={current === i ? 'step' : undefined} onClick={() => onJump(i)}>
        <span lang="ja">{c.kanji}</span><i style={{ transform: `scaleX(var(--p${i},0))` }} />
      </button></li>)}</ol>
  </nav>;
}
