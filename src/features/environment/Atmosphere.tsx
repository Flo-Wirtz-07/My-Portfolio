import { useEffect, useRef, type CSSProperties } from 'react';
import './Atmosphere.css';
import SeasonCanvas from '../seasons/SeasonCanvas';
import type { Season } from '../seasons/chapters';
import sakuraLeft from './sakura-left.webp';
import sakuraRight from './sakura-right.webp';

/** Decorative scenery stays outside the reading column. */
export default function Atmosphere({ season }: { season: Season }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const photo = new Image();
    photo.onload = () => ref.current?.setAttribute('data-photo', 'true');
    photo.src = import.meta.env.BASE_URL + 'assets/environment/fuji-daybreak.webp';
    const night = new Image();
    night.onload = () => ref.current?.setAttribute('data-night-photo', 'true');
    night.src = import.meta.env.BASE_URL + 'assets/environment/fuji-midnight.webp';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--travel', `${reduced.matches ? 0 : Math.min(window.scrollY, 1800)}px`);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    reduced.addEventListener('change', update);
    return () => { photo.onload = null; night.onload = null; cancelAnimationFrame(frame); window.removeEventListener('scroll', update); reduced.removeEventListener('change', update); };
  }, []);
  return <div ref={ref} className="atmosphere" aria-hidden="true">
    <div className="atmosphere-sky" />
    <div className="atmosphere-clouds" />
    <div className="atmosphere-stars">{Array.from({length: 24}, (_, i) => <i key={i} style={{left: `${(i * 37 + 7) % 100}%`, top: `${(i * 19 + 3) % 58}%`, animationDelay: `${i % 7}s`}} />)}</div>
    <div className="atmosphere-ridge ridge-far" style={{'--day-photo': 'url("'+import.meta.env.BASE_URL+'assets/environment/fuji-daybreak.webp")','--night-photo': 'url("'+import.meta.env.BASE_URL+'assets/environment/fuji-midnight.webp")'} as CSSProperties} />
    <div className="atmosphere-ridge ridge-near" />
    <div className="atmosphere-wash" />
    {(['spring', 'summer', 'autumn', 'winter'] as const).map(name => <div key={name} className="season-sky" data-sky={name} data-on={season === name} />)}
    {/* Decorative canopy. */}
    <img className="sakura-canopy sakura-left" src={sakuraLeft} alt="" />
    <img className="sakura-canopy sakura-right" src={sakuraRight} alt="" />
    <SeasonCanvas season={season} />
  </div>;
}
