import { useEffect, useRef } from 'react';
import type { Season } from './chapters';

type Particle = { type: Season; x: number; y: number; vx: number; vy: number; size: number; angle: number; spin: number; phase: number; alpha: number; colour: string };

const colours: Record<Season, [string[], string[]]> = { // dark, light
  spring: [['#e88cae', '#f2a3bc', '#ffc1d3'], ['#e07ba0', '#ee9ab6', '#d8698f']],
  summer: [['#dcf56a', '#f3ffa0', '#c4e85a'], ['#6d9c36', '#88b34b', '#4f8030']],
  autumn: [['#e8602c', '#f08a3c', '#c93f2b'], ['#cf4f22', '#dd7a2c', '#b23524']],
  winter: [['#eef5ff', '#cfe1fb', '#ffffff'], ['#9db7d6', '#b4c8e0', '#86a4c8']],
};
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

const petal = new Path2D('M0 8C-8 2 -7 -7 -1.6 -9L0 -7L1.6 -9C7 -7 8 2 0 8Z');
const maple = new Path2D('M0 10L0 5L-6 6.500L-4.800 4L-10 .5L-8 -.6L-9 -4.500L-5.600 -3.600L-4.800 -5.200L-2.300 -2.600L-3.300 -8L-1.500 -7L0 -11L1.500 -7L3.300 -8L2.300 -2.600L4.800 -5.200L5.600 -3.600L9 -4.500L8 -.6L10 .5L4.800 4L6 6.500L0 5Z');
const leaf = new Path2D('M0 9C-6 3 -5 -5 0 -10C5 -5 6 3 0 9Z');

export default function SeasonCanvas({ season }: { season: Season }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(season);
  useEffect(() => { target.current = season; }, [season]);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node?.getContext('2d');
    if (!node || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0, h = 0, frame = 0, last = performance.now();
    let items: Particle[] = [];
    const isLight = () => document.documentElement.dataset.theme === 'light';
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      w = innerWidth; h = innerHeight;
      node.width = w * ratio; node.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const spawn = (type: Season, anywhere: boolean): Particle => {
      const glow = type === 'summer';
      return {
        type, x: Math.random() * w, y: glow ? h * (.25 + Math.random() * .75) : anywhere ? Math.random() * h : -20,
        vx: glow ? (Math.random() - .5) * 14 : 8 + Math.random() * 16,
        vy: glow ? -4 - Math.random() * 8 : type === 'winter' ? 24 + Math.random() * 26 : 28 + Math.random() * 30,
        size: type === 'winter' ? 1.4 + Math.random() * 2.6 : type === 'autumn' ? .8 + Math.random() * .7 : .6 + Math.random() * .6,
        angle: Math.random() * 6.28, spin: (Math.random() - .5) * 1.8, phase: Math.random() * 6.28, alpha: 0,
        colour: pick(colours[type][isLight() ? 1 : 0]),
      };
    };
    // Text comes first: scenery fades as it drifts across the reading column.
    const clear = (x: number) => w < 900 ? .3 : Math.min(1, .16 + Math.max(0, Math.abs(x - w / 2) - 430) / 110);
    const draw = (now: number) => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const type = target.current, light = isLight(), goal = w < 700 ? 16 : 44;
      ctx.clearRect(0, 0, w, h);
      const live = items.filter(p => p.type === type).length;
      for (let i = live; i < goal; i++) items.push(spawn(type, live < goal - 4));
      items = items.filter(p => {
        p.alpha += (p.type === type ? 1 : -1) * dt * .9;
        p.alpha = Math.min(1, p.alpha);
        p.phase += dt; p.angle += p.spin * dt;
        p.x += (p.vx + Math.sin(p.phase * 1.3) * 16) * dt; p.y += p.vy * dt;
        if (p.x > w + 20) p.x = -20;
        if (p.alpha <= 0 || p.y > h + 24 || p.y < -30) return false;
        const a = p.alpha * clear(p.x);
        ctx.save(); ctx.translate(p.x, p.y); ctx.fillStyle = p.colour;
        if (p.type === 'winter') { ctx.globalAlpha = a * .85; ctx.beginPath(); ctx.arc(0, 0, p.size, 0, 6.29); ctx.fill(); }
        else if (p.type === 'summer' && !light) {
          const pulse = .25 + .75 * Math.max(0, Math.sin(p.phase * 1.6));
          ctx.globalAlpha = a * pulse * .16; ctx.beginPath(); ctx.arc(0, 0, 13 * p.size, 0, 6.29); ctx.fill();
          ctx.globalAlpha = a * pulse * .3; ctx.beginPath(); ctx.arc(0, 0, 6 * p.size, 0, 6.29); ctx.fill();
          ctx.globalAlpha = a * pulse; ctx.beginPath(); ctx.arc(0, 0, 2.2 * p.size, 0, 6.29); ctx.fill();
        } else {
          ctx.globalAlpha = a * .9; ctx.rotate(p.angle); ctx.scale(p.size * Math.cos(p.phase * .9) || .1, p.size);
          ctx.fill(p.type === 'autumn' ? maple : p.type === 'summer' ? leaf : petal);
        }
        ctx.restore();
        return true;
      });
      frame = requestAnimationFrame(draw);
    };
    resize(); addEventListener('resize', resize); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvas} className="season-canvas" />;
}
