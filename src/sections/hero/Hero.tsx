import { useEffect, useState, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import TalkingAvatar from './TalkingAvatar';
import HeroActions from './HeroActions';
import styles from './Hero.module.css';
import { skills, TechLogo, brandStyle } from './TechLogo';

const greetings = ['こんにちは', 'Hello', 'नमस्ते', 'ନମସ୍କାର', 'Hola', 'Bonjour', '안녕하세요', 'Ciao'];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const measure = useRef<HTMLSpanElement>(null);
  const [greetingWidth, setGreetingWidth] = useState<number>();
  useLayoutEffect(() => {
    const node = measure.current;
    if (!node) return;
    const update = () => setGreetingWidth(node.getBoundingClientRect().width);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [index]);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % greetings.length), 2600);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return <section className={styles.hero} aria-labelledby="hero-name">
    <div className={styles.intro}><div className={styles.copy}><div className={styles.eyebrow}>HUMAN. ENGINEER. EXPLORER.</div>
    <h1 className={styles.heading} id="hero-name">
      <span className="sr-only">Hello, I'm Bishal Ray.</span>
      <span className={styles.greeting} aria-hidden="true"><motion.span className={styles.greetingSlot} animate={{width:greetingWidth ?? "auto"}} transition={{duration:reduced ? 0 : .35, ease:[.22,1,.36,1]}}><span ref={measure} className={styles.greetingMeasure}>{greetings[index]}</span><AnimatePresence mode="wait" initial={false}><motion.span key={index} initial={reduced ? false : {y:14, opacity:0}} animate={{y:0, opacity:1}} exit={reduced ? undefined : {y:-14, opacity:0}} transition={{duration:.25}}>{greetings[index]}</motion.span></AnimatePresence></motion.span><span>, I'm</span></span>
      <span className={styles.name} aria-hidden="true">Bishal Ray.</span>
    </h1>
    <h2 className={styles.tagline}>Different fields. Same hunger.</h2>
    <p>Cloud by profession. Code by curiosity.<br/>Football by obsession.</p>
    <p className={styles.description}>A little logic, a little chaos, and an endless curiosity for what's next.</p>
    <HeroActions />
    </div><TalkingAvatar /></div>
    <div className={styles.expertise}><div className={styles.eyebrow}>MY EXPERTISE</div><div className={styles.carousel} tabIndex={0} aria-label="Technology stack"><div className={styles.track}>{[0,1].map(copy => <div className={styles.group} key={copy} aria-hidden={copy === 1}>{skills.map(({name, logo, color}) => <div className={styles.skill} key={name} style={brandStyle(color)}><TechLogo logo={logo}/><span>{name}</span></div>)}</div>)}</div></div></div>
  </section>;
}
