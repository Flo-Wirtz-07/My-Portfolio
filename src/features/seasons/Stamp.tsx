import { motion, useReducedMotion } from 'motion/react';
import type { Season } from './chapters';
import { knock } from './soundscape';
import { useSeasonStore } from './seasonStore';

const names: Record<Season, string> = { spring: 'spring', summer: 'summer', autumn: 'autumn', winter: 'winter' };

/** The large season character is also a station-style stamp to collect. */
export default function Stamp({ season, kanji }: { season: Season; kanji: string }) {
  const got = useSeasonStore(s => s.stamps.includes(season));
  const count = useSeasonStore(s => s.stamps.length);
  const collect = useSeasonStore(s => s.collect);
  const reduced = useReducedMotion();
  return <button type="button" className="stamp" data-stamp={season} data-got={got} aria-pressed={got}
    aria-label={got ? `${names[season]} stamp collected` : `Collect the ${names[season]} stamp`} onClick={() => { if (!got) { collect(season); knock(); } }}>
    <motion.span key={String(got)} className="stamp-face" lang="ja" initial={got && !reduced ? { scale: 1.7, rotate: 6, opacity: 0 } : false} animate={{ scale: 1, rotate: got ? -9 : 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 24 }}>{kanji}</motion.span>
    <span className="stamp-hint" aria-hidden="true">{got ? `${count} of 4` : 'Press to stamp'}</span>
  </button>;
}
