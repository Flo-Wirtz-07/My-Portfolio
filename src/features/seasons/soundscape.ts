import type { Season } from './chapters';

/** Every sound is generated in the browser, so there are no audio files to load. */
let context: AudioContext | undefined;
let master: GainNode;
let wind: GainNode;
let tone: BiquadFilterNode;
let timer: number | undefined;
let season: Season = 'spring';

function note(frequency: number, at: number, length: number, volume: number, type: OscillatorType = 'sine') {
  if (!context) return;
  const osc = context.createOscillator(), gain = context.createGain();
  osc.type = type; osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + .008);
  gain.gain.exponentialRampToValueAtTime(.0001, at + length);
  osc.connect(gain).connect(master); osc.start(at); osc.stop(at + length + .05);
}
/** A glass wind chime: a few partials that do not quite line up. */
function chime(at: number, volume = .05) {
  const base = 1900 + Math.random() * 500;
  [1, 2.42, 3.9].forEach((ratio, i) => note(base * ratio, at, 2.4 - i * .6, volume / (i + 1)));
}
function phrase() {
  if (!context) return;
  const t = context.currentTime + .05;
  if (season === 'spring') { const f = 2100 + Math.random() * 700; [0, .13, .22].forEach((d, i) => note(f * [1, 1.18, .94][i], t + d, .13, .025)); }
  if (season === 'summer') { for (let i = 0; i < 9; i++) note(4300, t + i * .055, .045, .012); if (Math.random() < .4) chime(t + .4); }
  if (season === 'autumn') for (let i = 0; i < 14; i++) note(3300 + (i % 2) * 40, t + i * .075, .09, .014 * Math.sin((i + 1) / 15 * Math.PI));
  if (season === 'winter' && Math.random() < .35) chime(t, .025);
  timer = window.setTimeout(phrase, 1700 + Math.random() * 2300);
}
export function setSeasonSound(next: Season) {
  season = next;
  if (!context) return;
  const t = context.currentTime;
  tone.frequency.setTargetAtTime({ spring: 520, summer: 380, autumn: 700, winter: 300 }[next], t, .8);
  wind.gain.setTargetAtTime({ spring: .05, summer: .03, autumn: .07, winter: .13 }[next], t, .8);
}
export function startSound() {
  if (!context) {
    context = new AudioContext();
    master = context.createGain(); master.gain.value = 0; master.connect(context.destination);
    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const noise = context.createBufferSource(); noise.buffer = buffer; noise.loop = true;
    tone = context.createBiquadFilter(); tone.type = 'lowpass';
    wind = context.createGain(); wind.gain.value = 0;
    noise.connect(tone).connect(wind).connect(master); noise.start();
  }
  void context.resume();
  master.gain.setTargetAtTime(.9, context.currentTime, .4);
  setSeasonSound(season);
  window.clearTimeout(timer); phrase();
}
export function stopSound() {
  window.clearTimeout(timer);
  if (context) master.gain.setTargetAtTime(0, context.currentTime, .15);
}
/** The soft knock of a wooden stamp. */
export function knock() {
  if (!context) return;
  const t = context.currentTime;
  note(150, t, .16, .5, 'triangle'); note(92, t, .24, .5);
}
