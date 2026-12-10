import { useEffect, useState } from 'react';
import { useThemeStore } from '../../stores/themeStore';
import styles from './Mascot.module.css';

const lines = ['Hey, internet!', 'Football later?', 'Still curious?', 'One more line of code?', 'Glad you’re here.'];

export default function Mascot() {
  const theme = useThemeStore(s => s.theme);
  const [clicks, setClicks] = useState(0);
  const [section, setSection] = useState('hero');
  const [talking, setTalking] = useState(false);
  useEffect(() => {
    const update = () => {
      const experience = document.getElementById('experience');
      const work = document.getElementById('work');
      setSection(work && work.getBoundingClientRect().top < innerHeight * .6 ? 'work' : experience && experience.getBoundingClientRect().top < innerHeight * .6 ? 'experience' : 'hero');
    };
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!talking) return;
    const timer = window.setTimeout(() => setTalking(false), 2800);
    return () => window.clearTimeout(timer);
  }, [talking, clicks]);
  const idle = section === 'work' ? 'What are we building?' : section === 'experience' ? 'Back to work!' : theme === 'dark' ? 'Past my bedtime…' : 'Hey, internet!';
  return <aside className={styles.mascot} data-night={theme === 'dark'} data-talking={talking}>
    <button type="button" className={styles.button} aria-label="Say hello to Mini Bishal" onClick={() => { setClicks(n => n + 1); setTalking(true); }}>
      <span className={styles.bubble} role="status">{talking ? lines[(clicks - 1) % lines.length] : idle}</span>
      <span className={styles.sleep} aria-hidden="true">z Z</span>
      <img src={`${import.meta.env.BASE_URL}assets/character/avatar.png`} alt="" draggable={false} />
    </button>
  </aside>;
}
