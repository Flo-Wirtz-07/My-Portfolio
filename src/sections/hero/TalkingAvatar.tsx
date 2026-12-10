import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring } from 'motion/react';
import { useThemeStore } from '../../stores/themeStore';
import styles from './TalkingAvatar.module.css';

const lines = ['Oi! You made it.', 'VAR checking my last commit.', 'Currently on loan to IT.', 'Where is my Ballon d’Or?', 'Clean sheets. Cleaner code.', 'Debugging in extra time.', 'One more commit. I swear.', 'No filler arcs here.', 'My skill tree is expanding.', 'Trust the process, gaffer.', 'Plot twist: it compiled.', 'まだまだ! Still evolving.'];
export default function TalkingAvatar() {
  const theme = useThemeStore(s => s.theme);
  const reduced = useReducedMotion();
  const [line, setLine] = useState(lines[0]);
  const [paused, setPaused] = useState(false);
  const [hits, setHits] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [shy, setShy] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tilt = useSpring(x, { stiffness: 150, damping: 20 });
  const lift = useSpring(y, { stiffness: 150, damping: 20 });
  const count = useRef(0);
  const reset = useRef<number | undefined>(undefined);
  const reactions = ['Ouch! That hurts!', 'Oi! Again?!', 'Why are you hitting me?!', 'I think you love me...', 'Just admit it already! ♡'];
  useEffect(() => {
    if (!hovered || hits || paused) return;
    const a = window.setTimeout(() => { setShy(true); setLine('Why are you staring at me?!'); }, 900);
    const b = window.setTimeout(() => setLine('Am I that handsome? ♡'), 3200);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, [hovered, hits, paused]);
  const next = () => {
    const n = ++count.current;
    setHits(n);
    setLine(reactions[Math.min(n - 1, reactions.length - 1)]);
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => {
      count.current = 0;
      setHits(0);
      setLine('Hehe... we are good now.');
    }, 4500);
  };
  useEffect(() => () => window.clearTimeout(reset.current), []);
  useEffect(() => {
    if (reduced || paused || hits || hovered) return;
    const timer = window.setInterval(() => setLine(old => { const choices = lines.filter(s => s !== old); return choices[Math.floor(Math.random()*choices.length)]; }), 2800);
    return () => window.clearInterval(timer);
  }, [reduced, paused, hits, hovered]);
  useEffect(() => { if (!count.current) setLine(theme === 'dark' ? 'Under the floodlights.' : 'Perfect weather for football.'); }, [theme]);
  return <div className={styles.character}>
    <div className={styles.dialogue}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={line} className={styles.bubble} initial={reduced ? false : {scale:.8, opacity:0, y:6}} animate={{scale:1,opacity:1,y:0}} exit={reduced ? undefined : {opacity:0,scale:.94}} transition={{type:'spring',stiffness:380,damping:23}}>{line}</motion.div>
      </AnimatePresence>
    </div>
    {/* Transparent football identity, layered behind the original portrait. */}
    <div className={styles.playerStage} data-hovered={hovered} onPointerEnter={e => { if (e.pointerType !== 'mouse') return; setHovered(true); if (!count.current && !paused) setLine('Oh? Hello there!'); }} onPointerMove={e => { if (reduced || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); const dx = Math.max(-1, Math.min(1, (e.clientX-r.left)/r.width*2-1)); const dy = Math.max(-1, Math.min(1, (e.clientY-r.top)/r.height*2-1)); x.set(dx*5); y.set(dy*5); e.currentTarget.style.setProperty('--pointer-x', `${-dx*9}px`); e.currentTarget.style.setProperty('--pointer-y', `${-dy*6}px`); }} onPointerLeave={e => { setHovered(false); setShy(false); x.set(0); y.set(0); e.currentTarget.style.removeProperty('--pointer-x'); e.currentTarget.style.removeProperty('--pointer-y'); }}>
      <div className={styles.ring} aria-hidden="true" />
      <span className={styles.number} aria-hidden="true">10</span>
    <motion.button type="button" className={styles.avatar} aria-label="Talk to Bishal" onClick={next} style={reduced ? undefined : {rotate:tilt,y:lift}} animate={reduced ? undefined : {scale:hovered ? 1.045 : 1}} transition={{type:'spring',stiffness:220,damping:18}} whileTap={reduced ? undefined : {scale:.95}}><motion.span className={styles.portrait} key={hits} initial={false} animate={reduced || !hits ? {x:0,y:0} : hits < 4 ? {x:[0,-5,5,-3,0]} : {y:[0,-7,0]}} transition={{duration:.35}}><img src={`${import.meta.env.BASE_URL}assets/character/avatar.png`} alt="Bishal as a chibi footballer" draggable={false}/>{(hits > 0 || shy) && <span className={styles.blush} data-deep={hits >= 4} aria-hidden="true"><i/><i/></span>}{hits >= 4 && <span className={styles.hearts} aria-hidden="true"><i>♡</i><i>♥</i></span>}</motion.span></motion.button>
    </div>
    <span className={styles.playerLabel}>PLAYER 10 / BR</span>
    <button type="button" className={styles.pause} onClick={() => setPaused(v => !v)} aria-pressed={paused}>{paused ? 'Play dialogue' : 'Pause dialogue'}</button>
  </div>;
}
