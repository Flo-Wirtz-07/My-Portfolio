import { useEffect, useRef, type CSSProperties } from 'react';
import './Atmosphere.css';
import { SakuraRain } from 'sakura-rain/react';
import sakuraLeft from './sakura-left.webp';
import sakuraRight from './sakura-right.webp';

/** Decorative scenery stays outside the reading column. */
export default function Atmosphere() {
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
    {/* Decorative canopy; the rain canvas is managed by the package. */}
    <img className="sakura-canopy sakura-left" src={sakuraLeft} alt="" />
    <img className="sakura-canopy sakura-right" src={sakuraRight} alt="" />
    <SakuraRain count={55} speed={0.45} wind={0.25}
      size={[14, 28]} colors={['#e88cae', '#f2a3bc', '#d77b9f', '#ffc1d3']}
      opacity={[0.65, 0.95]} interactive={true}
      respectReducedMotion={true} zIndex={2} />
  </div>;
}
