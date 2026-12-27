import { useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type { Season } from './chapters';
import { setSeasonSound, startSound, stopSound } from './soundscape';
import { useSeasonStore } from './seasonStore';

export default function SoundToggle({ season }: { season: Season }) {
  const on = useSeasonStore(s => s.sound);
  const toggle = useSeasonStore(s => s.toggleSound);
  useEffect(() => { setSeasonSound(season); }, [season]);
  useEffect(() => stopSound, []);
  return <button type="button" className="sound-toggle" aria-label="Season sounds" aria-pressed={on} title={on ? 'Turn sound off' : 'Turn sound on'}
    onClick={() => { if (on) stopSound(); else startSound(); toggle(); }}>{on ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>;
}
