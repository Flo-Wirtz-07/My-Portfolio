import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowUpRight, Square } from 'lucide-react';
import styles from './Hero.module.css';

// Put the actual PDF in public/assets/resume/resume.pdf.
const resumeUrl = `${import.meta.env.BASE_URL}assets/resume/resume.pdf`;
type Phase = 'idle' | 'loading' | 'ready';

export default function HeroActions() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');
  const request = useRef<AbortController | null>(null);
  const objectUrl = useRef<string | null>(null);
  useEffect(() => () => { request.current?.abort(); if (objectUrl.current) URL.revokeObjectURL(objectUrl.current); }, []);

  async function download() {
    if (phase === 'ready') { window.open(resumeUrl, '_blank', 'noopener,noreferrer'); return; }
    if (request.current) { request.current.abort(); return; }
    const controller = new AbortController();
    request.current = controller;
    setError(''); setProgress(null); setPhase('loading');
    const started = performance.now();
    let receivedProgress = 0;
    let frame = 0;
    const minimum = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 3000;
    const animate = () => {
      const elapsed = performance.now() - started;
      setProgress(Math.min(receivedProgress, minimum ? elapsed / minimum * 100 : 100));
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    try {
      const response = await fetch(resumeUrl, { signal: controller.signal });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) throw new Error('PDF unavailable');
      const total = Number(response.headers.get('content-length'));
      const reader = response.body?.getReader();
      let blob: Blob;
      if (reader) {
        const chunks: ArrayBuffer[] = []; let received = 0;
        while (true) {
          const {done, value} = await reader.read(); if (done) break;
          const copy = new Uint8Array(value.byteLength); copy.set(value); chunks.push(copy.buffer);
          received += value.byteLength;
          if (total > 0) receivedProgress = Math.min(99, received / total * 100);
        }
        blob = new Blob(chunks, {type:'application/pdf'});
      } else blob = await response.blob();
      if (controller.signal.aborted) return;
      // Keep the completion animation visible even for a cached/local PDF.
      receivedProgress = 100;
      await new Promise<void>((resolve) => {
        const finish = () => { clearTimeout(timer); controller.signal.removeEventListener('abort', finish); resolve(); };
        const timer = window.setTimeout(finish, Math.max(0, minimum - (performance.now() - started)));
        controller.signal.addEventListener('abort', finish, { once: true });
      });
      if (controller.signal.aborted) return;
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = objectUrl.current; link.download = 'Bishal-Ray-Resume.pdf'; document.body.append(link); link.click(); link.remove();
      setProgress(100); setPhase('ready');
    } catch { if (!controller.signal.aborted) setError('Résumé unavailable. Please try again later.'); setPhase('idle'); }
    finally { cancelAnimationFrame(frame); if (controller.signal.aborted) setPhase('idle'); request.current = null; }
  }
  return <>
    <div className={styles.actions}>
      <a className={styles.primary} href="#work">Explore My Work <span className={styles.arrowCircle}><ArrowUpRight size={18}/><ArrowUpRight size={18} aria-hidden="true"/></span></a>
      <button className={`${styles.secondary} ${styles.resumeAction}`} data-phase={phase} type="button" onClick={download} aria-label={phase === 'loading' ? 'Cancel résumé download' : phase === 'ready' ? 'Open résumé PDF' : 'Download résumé'}>
        <span className={styles.actionLabel}>{phase === 'ready' ? 'Open' : 'Résumé'}</span>
        <span className={styles.arrowCircle}>
          {phase === 'loading' ? <><span className={styles.downloadFill} style={{"--download-progress": `${progress ?? 0}%`} as CSSProperties} aria-hidden="true"/><span className={styles.downloadOrbit} aria-hidden="true"/><Square className={styles.downloadStop} size={12} fill="currentColor"/></> : phase === 'ready' ? <><ArrowUpRight size={18}/><ArrowUpRight size={18} aria-hidden="true"/></> : <><ArrowDown size={18}/><ArrowDown size={18} aria-hidden="true"/></>}
        </span>
      </button>
    </div>
    <p className="sr-only" role="status">{phase === 'loading' ? 'Downloading résumé' : phase === 'ready' ? 'Download requested. PDF ready to open.' : ''}</p>
    {error && <p className={styles.notice} role="status">{error}</p>}
  </>;
}
