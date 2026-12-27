import { motion, useReducedMotion } from 'motion/react';
import { chapters } from './chapters';
import { useSeasonStore } from './seasonStore';

const slots = [chapters[1], chapters[2], chapters[3], chapters[4]];

/** The finished card opens a hidden episode. */
export default function StampCard({ onJump }: { onJump: (index: number) => void }) {
  const stamps = useSeasonStore(s => s.stamps);
  const reset = useSeasonStore(s => s.reset);
  const reduced = useReducedMotion();
  const done = stamps.length === 4;
  return <section className="card" aria-labelledby="card-heading">
    <div className="card-paper">
      <div><h3 id="card-heading">{done ? 'A full year, collected.' : 'Your season card'}</h3>
        <p>{done ? 'You stayed for all four seasons. Here is the episode most visitors never find.' : 'Press the large character beside each chapter. Collect all four and a hidden episode opens.'}</p></div>
      <div className="card-slots">{slots.map((c, i) => { const got = stamps.includes(c.season); return <button type="button" key={c.id} data-stamp={c.season} data-got={got} aria-label={`${c.season}: ${got ? 'collected' : 'not collected, go to chapter'}`} onClick={() => onJump(i + 1)}><span lang="ja">{c.kanji}</span></button>; })}</div>
    </div>
    {done && <motion.div className="secret" initial={reduced ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} role="status">
      <div><span className="mono chapter-label">第00話 — THE CODE REVIEWER</span><h3>Behind every commit, a good boy.</h3><p>He has never read a pull request. He has approved all of them.</p><button type="button" onClick={reset}>Start the year again</button></div>
      <img src={`${import.meta.env.BASE_URL}assets/secret/code-reviewer.webp`} width="1000" height="879" alt="Bishal at his laptop with a golden puppy asleep on his shoulder" />
    </motion.div>}
  </section>;
}
