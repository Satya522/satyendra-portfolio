'use client';
import dynamic from 'next/dynamic';
import { startTransition, useCallback, useEffect, useRef, useState } from 'react';
const TailorModal = dynamic(() => import('./TailorModal').then((m) => m.TailorModal), { ssr: false });
import * as Dialog from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import { Toaster, toast } from 'sonner';
import { CONFIG, DATA, HEADLINES, type Item } from '../data/portfolio';
import { ALL_PROJECTS, PROJ, UPDATED, briefJson, briefMarkdown, briefVcard, download } from '../lib/brief';
import { FALLBACK_GITHUB, type GitHubPayload, type OpenSourcePR } from '../lib/github';
import { SEASONS, getAutoSeason, type ActiveSeason, type SeasonChoice } from '../lib/seasons';

const MODES = ['about', 'experience', 'projects', 'stack', 'credentials', 'contact'] as const;
type Mode = (typeof MODES)[number];
const NAV = ['ABOUT', 'WORK', 'PROJECTS', 'STACK', 'CREDENTIALS', 'CONTACT'];
const TICKS = 48;
const EASE = [0.22, 1, 0.36, 1] as const;
const GH_ACCENTS = [
  ['#10B981', 'rgba(16, 185, 129, 0.16)'],
  ['#38BDF8', 'rgba(56, 189, 248, 0.16)'],
  ['#F59E0B', 'rgba(245, 158, 11, 0.16)'],
  ['#A855F7', 'rgba(168, 85, 247, 0.16)'],
] as const;
const raw = (s: string) => ({ __html: s });
const isStub = (u: string) => !u || /^https?:\/\/(www\.)?(leetcode|credly)\.com\/?$/i.test(u);
const copy = (text: string, msg: string) => navigator.clipboard.writeText(text).then(() => toast.success(msg)).catch(() => toast.error('Copy failed'));

const ICONS = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  ),
  leetcode: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  monsoon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="M8 19v2" />
      <path d="M12 17v4" />
      <path d="M16 19v2" />
    </svg>
  ),
  summer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#FFB300" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  ),
  winter: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="2" x2="22" y1="12" y2="12" />
      <line x1="12" x2="12" y1="2" y2="22" />
      <path d="m20 16-4-4 4-4" />
      <path d="m4 8 4 4-4 4" />
      <path d="m16 4-4 4-4-4" />
      <path d="m8 20 4-4 4 4" />
    </svg>
  ),
  classic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#00E676" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z" />
    </svg>
  ),
};

function drawSnowflake(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number, alpha: number, tint: boolean) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = tint ? `rgba(186, 230, 253, ${alpha})` : `rgba(240, 249, 255, ${alpha})`;
  ctx.lineWidth = Math.max(0.8, r * 0.14);
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cx = Math.cos(a);
    const cy = Math.sin(a);
    ctx.moveTo(0, 0);
    ctx.lineTo(cx * r, cy * r);
    // Crisp side crystal needles
    const b1 = r * 0.52;
    const b2 = r * 0.34;
    ctx.moveTo(cx * b1, cy * b1);
    ctx.lineTo(cx * b1 + Math.cos(a + 0.65) * b2, cy * b1 + Math.sin(a + 0.65) * b2);
    ctx.moveTo(cx * b1, cy * b1);
    ctx.lineTo(cx * b1 + Math.cos(a - 0.65) * b2, cy * b1 + Math.sin(a - 0.65) * b2);
  }
  ctx.stroke();
  ctx.restore();
}

function drawStarGlint(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, alpha: number, tint: boolean) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = tint ? `rgba(254, 240, 138, ${alpha})` : `rgba(251, 146, 60, ${alpha})`;
  ctx.beginPath();
  const inner = r * 0.18;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a + Math.PI / 4) * inner, Math.sin(a + Math.PI / 4) * inner);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawRainStreak(ctx: CanvasRenderingContext2D, x: number, y: number, len: number, alpha: number, tint: boolean) {
  ctx.save();
  ctx.strokeStyle = tint ? `rgba(103, 232, 249, ${alpha})` : `rgba(34, 211, 238, ${alpha})`;
  ctx.lineWidth = tint ? 1.25 : 0.95;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - len * 0.24, y + len);
  ctx.stroke();
  ctx.restore();
}

function SeasonalFX({ season, intensity }: { season: ActiveSeason; intensity: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || season === 'classic' || intensity <= 0) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let timer = 0;
    let last = 0;
    let dead = false;
    let started = false;
    let w = (canvas.width = innerWidth);
    let h = (canvas.height = innerHeight);
    const onResize = () => {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
    };
    addEventListener('resize', onResize, { passive: true });

    const scale = intensity / 100;
    const baseCount = season === 'monsoon' ? 44 : season === 'winter' ? 20 : 16;
    const mobileFactor = w < 768 ? 0.45 : 1;
    const count = Math.max(4, Math.round(baseCount * scale * mobileFactor));
    const items = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: season === 'monsoon'
        ? 16 + Math.random() * 20
        : season === 'winter'
          ? 4 + Math.random() * 6
          : 3 + Math.random() * 5.5,
      vy: season === 'monsoon'
        ? 9 + Math.random() * 6.5
        : season === 'winter'
          ? 0.35 + Math.random() * 0.65
          : -(0.08 + Math.random() * 0.18),
      vx: season === 'monsoon'
        ? -(2.1 + Math.random() * 1.4)
        : (Math.random() - 0.5) * 0.26,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.01,
      rot: Math.random() * Math.PI,
      alpha: (season === 'monsoon' ? 0.2 + Math.random() * 0.35 : 0.24 + Math.random() * 0.38) * Math.min(1, 0.45 + scale * 0.55),
      alt: idx % 3 === 0,
    }));

    const rays = season === 'summer' ? Array.from({ length: Math.max(2, Math.round(4 * scale)) }, (_, idx) => ({
      x: (idx + 0.4) * (w / 4.2),
      width: 65 + (idx % 3) * 45,
      phase: idx * 1.3,
    })) : [];

    const tick = (t: number) => {
      if (dead) return;
      if (document.hidden || t - last < 34) {
        raf = requestAnimationFrame(tick);
        return;
      }
      last = t;
      ctx.clearRect(0, 0, w, h);

      if (season === 'summer') {
        for (const ray of rays) {
          const drift = Math.sin(t * 0.00035 + ray.phase) * 45;
          const strength = (0.045 + 0.03 * Math.sin(t * 0.0008 + ray.phase)) * scale;
          ctx.save();
          ctx.translate(ray.x + drift, -40);
          ctx.rotate(-0.34);
          const g = ctx.createLinearGradient(0, 0, 0, h * 0.92);
          g.addColorStop(0, `rgba(253, 224, 71, ${strength * 1.4})`);
          g.addColorStop(0.55, `rgba(245, 158, 11, ${strength * 0.65})`);
          g.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(-ray.width / 2, 0, ray.width, h * 0.92);
          ctx.restore();
        }
      }

      for (const p of items) {
        p.x += p.vx + (season === 'monsoon' ? 0 : Math.sin(t * 0.0008 + p.phase) * (season === 'winter' ? 0.35 : 0.16));
        p.y += p.vy;
        p.rot += p.spin;
        if (p.y > h + 32) { p.y = -32; p.x = Math.random() * (w + 140); }
        if (p.y < -32) { p.y = h + 32; p.x = Math.random() * w; }
        if (p.x > w + 40) p.x = -32;
        if (p.x < -40) p.x = w + 32;

        if (season === 'monsoon') {
          drawRainStreak(ctx, p.x, p.y, p.size, p.alpha, p.alt);
        } else if (season === 'winter') {
          drawSnowflake(ctx, p.x, p.y, p.size, p.rot, p.alpha, p.alt);
        } else {
          const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 0.0022 + p.phase));
          drawStarGlint(ctx, p.x, p.y, p.size, p.alpha * twinkle, p.alt);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    /* Start ambient particle loop cleanly after initial load quiet window or on first interaction */
    const startLoop = () => {
      if (dead || started) return;
      started = true;
      window.clearTimeout(timer);
      removeEventListener('pointerdown', startLoop);
      removeEventListener('keydown', startLoop);
      raf = requestAnimationFrame(tick);
    };
    addEventListener('pointerdown', startLoop, { passive: true, once: true });
    addEventListener('keydown', startLoop, { passive: true, once: true });
    timer = window.setTimeout(startLoop, 6000);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      removeEventListener('pointerdown', startLoop);
      removeEventListener('keydown', startLoop);
      cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
    };
  }, [season, intensity]);

  if (season === 'classic' || intensity <= 0) return null;
  return <canvas ref={canvasRef} className="season-canvas" aria-hidden="true" />;
}

interface RevealState {
  id: number;
  to: ActiveSeason;
  x: string;
  y: string;
  phase: 'cover' | 'split';
}

function SeasonReveal({ state }: { state: RevealState | null }) {
  if (!state) return null;
  const meta = SEASONS[state.to];
  const isSplit = state.phase === 'split';

  return (
    <div
      className={`season-reveal ${isSplit ? 'is-splitting' : 'is-covering'}`}
      data-reveal-season={state.to}
      style={{
        ['--rx' as string]: state.x,
        ['--ry' as string]: state.y,
        ['--r-veil' as string]: meta.veil,
        ['--r-accent' as string]: meta.accent,
      }}
      aria-hidden="true"
    >
      {state.to === 'monsoon' && Array.from({ length: 6 }, (_, idx) => (
        <div key={idx} className={`season-rain rain-${idx}`} />
      ))}
      {state.to === 'summer' && Array.from({ length: 5 }, (_, idx) => (
        <div key={idx} className={`season-ray ray-${idx}`} />
      ))}
      {state.to === 'winter' && Array.from({ length: 6 }, (_, idx) => (
        <div key={idx} className={`season-ice ice-${idx}`} />
      ))}
      {state.to === 'classic' && <div className="season-fade-veil" />}
      <div className="season-emblem">
        <div className="season-emblem-icon">{ICONS[state.to]}</div>
        <div className="season-emblem-title">{meta.banner}</div>
        <div className="season-emblem-sub">{meta.hint}</div>
      </div>
    </div>
  );
}

function CountUp({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);
  const firstMount = useRef(true);
  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false;
      setDisplay(value);
      return;
    }
    const m = value.match(/^(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) { setDisplay(value); return; }
    const rawNum = m[1].replace(/,/g, '');
    const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0;
    const intLen = rawNum.split('.')[0].length;
    const target = parseFloat(rawNum);
    const suffix = m[2];
    const fmt = (n: number) => {
      const s = n.toFixed(decimals);
      const [ip, dp] = s.split('.');
      const grouped = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      const core = decimals ? grouped + '.' + dp : intLen > 1 ? grouped.padStart(intLen, '0') : grouped;
      return core + suffix;
    };
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 850);
      const e = 1 - Math.pow(1 - p, 3);
      setDisplay(fmt(target * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{display}</>;
}

export default function Portfolio() {
  const [mode, setMode] = useState<Mode>('about');
  const [idx, setIdx] = useState(0);
  const [tab, setTab] = useState<'flagship' | 'labs' | 'github'>('flagship');
  const [trace, setTrace] = useState(false);
  const [brief, setBrief] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [clock, setClock] = useState('--:--');
  const [arch, setArch] = useState(false);
  const [dossier, setDossier] = useState(false);
  const [tailor, setTailor] = useState(false);
  const [contactApiReady, setContactApiReady] = useState(false);
  const [gh, setGh] = useState<GitHubPayload>(FALLBACK_GITHUB);
  const [seasonChoice, setSeasonChoice] = useState<SeasonChoice>('auto');
  const [autoSeason, setAutoSeason] = useState<ActiveSeason>('winter');
  const [seasonOpen, setSeasonOpen] = useState(false);
  const [fxIntensity, setFxIntensity] = useState(100);
  const [reveal, setReveal] = useState<RevealState | null>(null);
  const seasonRef = useRef<HTMLDivElement>(null);
  const revealTimers = useRef<number[]>([]);
  const activeSeason: ActiveSeason = seasonChoice === 'auto' ? autoSeason : seasonChoice;
  const seasonMeta = SEASONS[activeSeason];

  const githubItems: Item[] = gh.repos.map((r, n) => {
    const [accent, accentSoft] = GH_ACCENTS[n % GH_ACCENTS.length];
    return {
      id: `gh-${r.name.toLowerCase()}`,
      index: String(n + 1).padStart(2, '0'),
      railTitle: r.name,
      railSub: `${r.language} · ★ ${r.stars}`,
      shortLabel: r.name.slice(0, 9).toUpperCase(),
      status: gh.source === 'live' ? 'LIVE REPO' : 'GITHUB REPO',
      isLive: gh.source === 'live',
      period: `PUSHED ${r.pushedAt.slice(0, 7)}`,
      domain: r.language.toUpperCase(),
      accent,
      accentSoft,
      title: r.name,
      subtitle: `<strong>github.com/${gh.username}/${r.name}</strong> &middot; ${r.language}`,
      telemetry: [
        { k: 'LANG', v: r.language.toUpperCase() },
        { k: 'STARS', v: String(r.stars).padStart(2, '0') },
        { k: 'FORKS', v: String(r.forks).padStart(2, '0') },
      ],
      summary: r.description,
      traceLabel: 'Live Sync Status',
      traceText: `${gh.source === 'live' ? 'Fetched live' : 'Fallback snapshot'} from GitHub API (@${gh.username}, ${gh.stats.publicRepos} public repos).`,
      stack: r.topics.length ? r.topics : [r.language, 'GitHub'],
    };
  });

  const rawList: Item[] = mode === 'projects'
    ? (tab === 'flagship' ? DATA.projectsFlagship : tab === 'labs' ? DATA.projectsLabs : githubItems)
    : DATA[mode];
  const list: Item[] = rawList.map((entry) => {
    if (entry.id !== 'cred-opensource') return entry;
    return {
      ...entry,
      telemetry: [
        { k: 'MERGED', v: String(gh.stats.mergedPRs).padStart(2, '0') },
        { k: 'ACTIVE PRs', v: `${String(gh.stats.openPRs).padStart(2, '0')} OPEN` },
        { k: 'REPOS', v: `${gh.stats.publicRepos} PUBLIC` },
      ],
    };
  });
  const i = Math.min(idx, Math.max(0, list.length - 1));
  const item = list[i];
  const themeAccent = seasonMeta.accent;
  const themeAccentSoft = seasonMeta.accentSoft;
  const pct = list.length > 1 ? i / (list.length - 1) : 0;
  const pcfg = mode === 'projects'
    ? (tab === 'github'
        ? { repoUrl: gh.repos[i]?.url ?? '', liveDemo: gh.repos[i]?.homepage ?? '' }
        : PROJ[item.id] ?? {})
    : {};

  const go = useCallback((m: Mode, n = 0) => { setMode(m); setIdx(n); setTrace(false); setCmd(false); }, []);
  const step = useCallback((d: number) => { setIdx((x) => (x + d + list.length) % list.length); setTrace(false); }, [list.length]);

  useEffect(() => { // deep link on load
    const h = location.hash.slice(1);
    if (h === 'brief') setBrief(true);
    else if ((MODES as readonly string[]).includes(h)) go(h as Mode);
  }, [go]);
  useEffect(() => { history.replaceState(null, '', brief ? '#brief' : '#' + mode); }, [mode, brief]);
  useEffect(() => { // aura parallax
    if (!matchMedia('(pointer: fine)').matches) return;
    const r = document.documentElement.style;
    const m = (e: PointerEvent) => { r.setProperty('--px', String(e.clientX / innerWidth - 0.5)); r.setProperty('--py', String(e.clientY / innerHeight - 0.5)); };
    addEventListener('pointermove', m, { passive: true }); return () => removeEventListener('pointermove', m);
  }, []);
  useEffect(() => { // full-UI theme color binding (every theme uses its vivid high-visibility palette)
    const r = document.documentElement.style;
    r.setProperty('--accent', themeAccent);
    r.setProperty('--accent-soft', themeAccentSoft);
    r.setProperty('--accent-2', seasonMeta.accentSecondary);
    r.setProperty('--season-bg', seasonMeta.bg);
  }, [themeAccent, themeAccentSoft, seasonMeta.accentSecondary, seasonMeta.bg]);
  useEffect(() => {
    const t = () => startTransition(() => setClock(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date())));
    const id0 = window.setTimeout(t, 400);
    const id = setInterval(t, 15000);
    return () => { clearTimeout(id0); clearInterval(id); };
  }, []);
  useEffect(() => {
    startTransition(() => {
      setAutoSeason(getAutoSeason(new Date()));
      try {
        const saved = localStorage.getItem('sk_season_theme') as SeasonChoice | null;
        if (saved && (saved === 'auto' || saved in SEASONS)) setSeasonChoice(saved);
        const savedFx = localStorage.getItem('sk_season_fx');
        if (savedFx !== null && !Number.isNaN(+savedFx)) setFxIntensity(Math.max(0, Math.min(100, +savedFx)));
      } catch {}
    });
    return () => { revealTimers.current.forEach((id) => clearTimeout(id)); };
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute('data-season', activeSeason);
  }, [activeSeason]);
  useEffect(() => {
    if (!seasonOpen) return;
    const onDown = (e: MouseEvent) => { if (seasonRef.current && !seasonRef.current.contains(e.target as Node)) setSeasonOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSeasonOpen(false); };
    addEventListener('mousedown', onDown); addEventListener('keydown', onKey);
    return () => { removeEventListener('mousedown', onDown); removeEventListener('keydown', onKey); };
  }, [seasonOpen]);
  const changeFx = (val: number) => {
    setFxIntensity(val);
    try { localStorage.setItem('sk_season_fx', String(val)); } catch {}
  };
  const pickSeason = (choice: SeasonChoice) => {
    setSeasonOpen(false);
    try { localStorage.setItem('sk_season_theme', choice); } catch {}
    const resolved = choice === 'auto' ? autoSeason : choice;
    if (resolved === activeSeason || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeasonChoice(choice);
      return;
    }
    revealTimers.current.forEach((id) => clearTimeout(id));
    const rect = seasonRef.current?.getBoundingClientRect();
    const x = rect ? `${Math.round(rect.left + rect.width / 2)}px` : '82%';
    const y = rect ? `${Math.round(rect.top + rect.height / 2)}px` : '36px';
    const id = Date.now();
    setReveal({ id, to: resolved, x, y, phase: 'cover' });
    const t1 = window.setTimeout(() => {
      document.documentElement.classList.add('theme-swap');
      setSeasonChoice(choice);
      requestAnimationFrame(() => document.documentElement.classList.remove('theme-swap'));
    }, 300);
    const t2 = window.setTimeout(() => {
      setReveal((cur) => (cur?.id === id ? { ...cur, phase: 'split' } : cur));
    }, 430);
    const t3 = window.setTimeout(() => {
      setReveal((cur) => (cur?.id === id ? null : cur));
    }, 900);
    revealTimers.current = [t1, t2, t3];
  };
  useEffect(() => {
    let active = true;
    let fetched = false;
    const load = () => {
      if (!active || fetched) return;
      fetched = true;
      window.clearTimeout(timer);
      removeEventListener('pointerdown', load);
      removeEventListener('keydown', load);
      fetch('/api/github')
        .then((r) => (r.ok ? r.json() : null))
        .then((d: GitHubPayload | null) => { if (active && d && Array.isArray(d.repos) && d.repos.length > 0) startTransition(() => setGh(d)); })
        .catch(() => {});
      fetch('/api/contact')
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { configured?: boolean } | null) => { if (active && d?.configured) startTransition(() => setContactApiReady(true)); })
        .catch(() => {});
    };
    addEventListener('pointerdown', load, { passive: true, once: true });
    addEventListener('keydown', load, { passive: true, once: true });
    const timer = window.setTimeout(load, 5000);
    return () => {
      active = false;
      window.clearTimeout(timer);
      removeEventListener('pointerdown', load);
      removeEventListener('keydown', load);
    };
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd((o) => !o); return; }
      const el = e.target as HTMLElement;
      if (/INPUT|TEXTAREA|SELECT/.test(el.tagName) || e.metaKey || e.ctrlKey || e.altKey || brief || cmd || tailor) return;
      if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key.toLowerCase() === 'b') setBrief(true);
      else if (e.key.toLowerCase() === 't') setTailor(true);
      else if (/^[1-6]$/.test(e.key)) go(MODES[+e.key - 1]);
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [step, go, brief, cmd, tailor]);

  let touchX = 0;
  const L = CONFIG.hiringLogistics;
  return (
    <main className="stage-shell" aria-label="Satyendra Kumar Portfolio">
      <SeasonalFX season={activeSeason} intensity={fxIntensity} />
      <SeasonReveal state={reveal} />
      <div className="ambient-layer" aria-hidden="true"><div className="aura-orb aura-top" /><div className="aura-orb aura-bottom" /><div className="film-grain" /></div>
      <div className="top-progress" aria-hidden="true"><div className="top-progress-fill" style={{ background: themeAccent, transform: `scaleX(${(i + 1) / list.length})`, transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }} /></div>
      <div className="stage-container">
        <header className="stage-header">
          <div className="header-left">
            <div className="identity-bar">
              <div className="identity-avatar" aria-hidden="true"><span className="identity-monogram">SK</span></div>
              <div className="identity-text"><span className="identity-name">Satyendra Kumar</span><span className="identity-role">Java Full-Stack Developer</span></div>
              <button className="availability-pill" data-open={mode === 'contact'} type="button" onClick={() => go('contact')}><span className="live-green-dot" aria-hidden="true" /><span>Open to SDE-1</span></button>
            </div>
            <h1 className="editorial-headline" key={mode} dangerouslySetInnerHTML={raw(HEADLINES[mode])} />
          </div>
          <div className="header-hud">
            <div className="season-wrap" ref={seasonRef}>
              <button
                className="hud-pill pill-season"
                data-season-id={activeSeason}
                data-open={seasonOpen}
                type="button"
                aria-haspopup="menu"
                aria-expanded={seasonOpen}
                aria-label={`Theme: ${seasonMeta.label}`}
                title={`${seasonMeta.label} theme`}
                onClick={() => setSeasonOpen((o) => !o)}
              >
                {ICONS[activeSeason]}
              </button>
              {seasonOpen && (
                <div className="season-menu" role="menu" aria-label="Theme switcher">
                  <div className="season-row">
                    {(['monsoon', 'summer', 'winter', 'classic'] as ActiveSeason[]).map((s) => {
                      const active = activeSeason === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          data-tile={s}
                          title={`${SEASONS[s].label} (${SEASONS[s].tag})`}
                          className={'season-chip' + (active ? ' is-selected' : '')}
                          style={{ ['--tile-accent' as string]: SEASONS[s].accent }}
                          onClick={() => pickSeason(s)}
                        >
                          {ICONS[s]}
                          <span>{SEASONS[s].label}</span>
                        </button>
                      );
                    })}
                  </div>
                  {activeSeason !== 'classic' && (
                    <div className="season-dock-foot">
                      <input
                        type="range"
                        className="season-slider"
                        min={0}
                        max={100}
                        step={25}
                        value={fxIntensity}
                        aria-label="Effect intensity"
                        onChange={(e) => changeFx(Number(e.target.value))}
                      />
                      <span className="season-fx-val">{fxIntensity}%</span>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button className="hud-pill pill-brief" data-open={brief} type="button" onClick={() => setBrief(true)}><span>1-PAGE BRIEF</span></button>
            <button className="hud-pill pill-cmd" data-open={cmd} type="button" onClick={() => setCmd(true)}><span>COMMAND</span><span className="cmd-kbd">⌘K</span></button>
            <button className="resume-pill pill-resume" data-open={dossier} type="button" onClick={() => setDossier(true)}><span>Resume PDF</span><span aria-hidden="true">↓</span></button>
          </div>
        </header>

        <nav className="section-nav" role="tablist" aria-label="Portfolio sections">
          {MODES.map((m, n) => (
            <button key={m} className={'nav-tab' + (m === mode ? ' is-active' : '')} style={{ position: 'relative' }} type="button" role="tab" aria-selected={m === mode} onClick={() => go(m)}>
              <span className="nav-tab-num">0{n + 1}</span><span>{NAV[n]}</span>
              {m === mode && <div className="nav-laser" style={{ position: 'absolute', left: 0, right: 0, bottom: -1, width: 'auto', transform: 'none' }} />}
            </button>
          ))}
        </nav>

        <div className="split-stage">
          <nav className="rail-col" aria-label="Section items">
            <div className={'proj-subtoggle' + (mode === 'projects' ? ' is-visible' : '')}>
              <button className={'subtoggle-btn' + (tab === 'flagship' ? ' is-active' : '')} type="button" onClick={() => { setTab('flagship'); setIdx(0); }}>FLAGSHIP (04)</button>
              <span className="subtoggle-sep">|</span>
              <button className={'subtoggle-btn' + (tab === 'labs' ? ' is-active' : '')} type="button" onClick={() => { setTab('labs'); setIdx(0); }}>AI &amp; MCP LABS (03)</button>
              <span className="subtoggle-sep">|</span>
              <button className={'subtoggle-btn' + (tab === 'github' ? ' is-active' : '')} type="button" onClick={() => { setTab('github'); setIdx(0); }}>LIVE GITHUB ({String(gh.repos.length).padStart(2, '0')})</button>
            </div>
            <div className="mobile-rail">
              {list.map((r, n) => (<button key={r.id} type="button" className={'mobile-pill' + (n === i ? ' is-active' : '')} onClick={() => setIdx(n)}><span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: n === i ? themeAccent : '#9a9aa6' }}>{r.index}</span><span>{r.railTitle}</span></button>))}
            </div>
            <div className="desktop-rail-wrap">
              <div className="rail-track-line" aria-hidden="true" />
              <div className="rail-indicator" aria-hidden="true" style={{ height: 100 / list.length + '%', transform: `translateY(${i * 100}%)`, transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }} />
              <ul className="desktop-rail-list">
                {list.map((r, n) => (
                  <li key={r.id}><button type="button" className={'rail-item-btn' + (n === i ? ' is-active' : '')} aria-current={n === i} onClick={() => { setIdx(n); setTrace(false); }}>
                    <span className="rail-idx">{r.index}</span>
                    <div className="rail-meta"><div className="rail-title-row"><span className="rail-title">{r.railTitle}</span>{r.isLive && <span className={'rail-live-dot' + (n === i ? ' pulse-live' : '')} style={{ backgroundColor: activeSeason === 'classic' ? r.accent : themeAccent, opacity: n === i ? 1 : 0.32 }} />}</div><p className="rail-sub">{r.railSub}</p></div>
                  </button></li>
                ))}
              </ul>
            </div>
          </nav>

          <article id="main-spotlight" className="spotlight-col" tabIndex={-1} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--sx', e.clientX - r.left + 'px'); e.currentTarget.style.setProperty('--sy', e.clientY - r.top + 'px'); }} onTouchStart={(e) => { touchX = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX; if (Math.abs(d) > 60) step(d < 0 ? 1 : -1); }}>
              <div key={mode + tab + item.id} className="spotlight-body">
                <div className="spotlight-top">
                  <div>
                    <div className="spot-kicker">
                      <span className="spot-status">{item.isLive && <span className="status-dot" style={{ width: 6, height: 6 }} />}{item.status}</span>
                      <span className="spot-sep">/</span><span className="spot-period">{item.period}</span><span className="spot-sep">/</span><span className="spot-domain">{item.domain}</span>
                    </div>
                    <h2 className="spot-title">{item.title}</h2>
                    <div className="spot-subtitle" dangerouslySetInnerHTML={raw(item.subtitle)} />
                  </div>
                  <div className="digit-viewport" aria-hidden="true"><div className="digit-track" style={{ transform: `translateY(-${i * 54}px)` }}>{Array.from({ length: Math.max(5, list.length) }, (_, n) => String(n + 1).padStart(2, '0')).map((d, n) => <div key={d} className={'digit-cell' + (n === i ? ' is-active' : '')}>{d}</div>)}</div></div>
                </div>
                <Body item={item} openSourcePRs={gh.openSourcePRs} contactApiReady={contactApiReady} go={go} openBrief={() => setBrief(true)} openDossier={() => setDossier(true)} />
                {item.traceText && (
                  <div className="trace-wrap" style={{ display: 'block' }}>
                    <button className="trace-btn" type="button" aria-expanded={trace} onClick={() => setTrace((o) => !o)}><span className="trace-sym">{trace ? '−' : '+'}</span><span>{trace ? 'Hide Note' : item.traceLabel || 'Inspect Engineering Trace'}</span></button>
                    <div className={'trace-panel' + (trace ? ' is-open' : '')}><div className="trace-inner"><p className="trace-text">{item.traceText}</p></div></div>
                  </div>
                )}
              </div>
            <div className="spotlight-footer">
              <div className="stack-row">{(item.stack ?? []).map((t, n, a) => (<span key={t}><span>{t}</span>{n < a.length - 1 && <span className="stack-slash"> / </span>}</span>))}</div>
              <div className="spotlight-actions">
                {pcfg.liveDemo && <a className="project-action-pill live-demo-pill is-visible" href={pcfg.liveDemo} target="_blank" rel="noopener noreferrer"><span>Live Demo</span><span aria-hidden="true">↗</span></a>}
                {pcfg.repoUrl && <a className="project-action-pill github-link is-visible" href={pcfg.repoUrl} target="_blank" rel="noopener noreferrer"><span>GitHub</span><span aria-hidden="true">↗</span></a>}
                {mode === 'projects' && tab !== 'github' && <button type="button" className="project-action-pill preview-ui-pill is-visible" onClick={() => setArch(true)}><span>Architecture &amp; UI</span></button>}
                <button className="nav-circle" type="button" aria-label="Previous item" onClick={() => step(-1)}>←</button>
                <button className="nav-circle" type="button" aria-label="Next item" onClick={() => step(1)}>→</button>
              </div>
            </div>
          </article>
        </div>

        <div className="bezel-section">
          <div className="bezel-meta">
            <span>SCRUB TIMELINE · SWIPE ON MOBILE</span>
            <span className="bezel-count">{item.index} / {String(list.length).padStart(2, '0')}</span>
          </div>
          <div className="bezel-ruler" role="slider" tabIndex={0} aria-label="Scrub active track" aria-valuemin={1} aria-valuemax={list.length} aria-valuenow={i + 1} aria-valuetext={item.railTitle}
            onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setIdx(Math.round(((e.clientX - r.left) / r.width) * (list.length - 1))); }}>
            <div className="bezel-needle" aria-hidden="true" style={{ left: pct * 100 + '%' }} />
            {Array.from({ length: TICKS }, (_, t) => {
              const major = t === 0 || t === TICKS - 1 || t % Math.round((TICKS - 1) / Math.max(1, list.length - 1)) === 0;
              const near = Math.abs(t / (TICKS - 1) - pct) < 0.075;
              return <span key={t} className="bezel-tick" aria-hidden="true" style={{ height: major ? 20 : near ? 15 : 9, backgroundColor: near ? themeAccent : major ? 'rgba(255,255,255,.36)' : 'rgba(255,255,255,.12)' }} />;
            })}
          </div>
          <div className="bezel-labels">{list.map((r, n) => <button key={r.id} type="button" className={'bezel-label-btn' + (n === i ? ' is-active' : '')} onClick={() => setIdx(n)}>{r.shortLabel}</button>)}</div>
        </div>

        <footer className="minimal-footer" aria-label="Location and profiles">
          <div className="footer-meta">
            <span className="ist-clock"><span>THANE, IN</span><span className="profile-sep">·</span><span>{clock} IST</span></span>
          </div>
          <div className="profiles-links">
            <a className="profile-text-link" href={CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer">{ICONS.linkedin}<span>LinkedIn</span></a><span className="profile-sep">/</span>
            <a className="profile-text-link" href={CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">{ICONS.github}<span>GitHub</span></a><span className="profile-sep">/</span>
            {!isStub(CONFIG.leetcodeUrl) && <><a className="profile-text-link" href={CONFIG.leetcodeUrl} target="_blank" rel="noopener noreferrer">{ICONS.leetcode}<span>LeetCode</span></a><span className="profile-sep">/</span></>}
            <button className="profile-text-link" type="button" onClick={() => go('contact')}>{ICONS.mail}<span>Message</span></button><span className="profile-sep">/</span>
            <button className="profile-text-link" type="button" onClick={() => copy(location.href, 'Link copied')}>{ICONS.link}<span>Copy</span></button>
          </div>
        </footer>
      </div>

      {brief && <Dialog.Root open={brief} onOpenChange={setBrief}>
        <Dialog.Portal>
          <Dialog.Overlay className="modal-backdrop is-open">
            <Dialog.Content className="modal-card modal-sheet" aria-describedby={undefined} onOpenAutoFocus={(e) => e.preventDefault()}>
              <div className="modal-header"><div><div className="modal-kicker">1-PAGE RECRUITER BRIEF · 15-SECOND SCAN · PRESS B</div><Dialog.Title className="modal-name">Satyendra Kumar</Dialog.Title></div><Dialog.Close className="modal-close" aria-label="Close">✕</Dialog.Close></div>
              <div className="modal-body sheet-scroll">
                <div className="brief-scan">
                  {([['TARGET ROLES', L.targetRoles], ['AVAILABILITY', L.noticePeriod], ['LOCATIONS', L.locations], ['PROOF', `${DATA.projectsFlagship.length} flagship · ${DATA.projectsLabs.length} AI labs · ${gh.stats.mergedPRs} merged OSS PR`]] as const).map(([k, v]) => <div className="brief-cell" key={k}><b>{k}</b><span>{v}</span></div>)}
                </div>
                <div className="brief-meta"><span>UPDATED {UPDATED.toUpperCase()}</span><span>8.55 CGPA</span><span>AWS CCP</span><span>OPEN SOURCE ({gh.openSourcePRs.length} PRs)</span></div>
                <div className="brief-export">
                  <button type="button" onClick={() => window.print()}>PRINT / SAVE PDF</button>
                  <button type="button" onClick={() => { setBrief(false); setTailor(true); }}>MATCH JOB (JD)</button>
                  <button type="button" onClick={() => copy(briefMarkdown(gh.openSourcePRs), 'Brief copied as Markdown')}>COPY MARKDOWN</button>
                  <button type="button" onClick={() => download('resume.json', 'application/json', briefJson(gh.openSourcePRs))}>JSON RESUME ↓</button>
                  <button type="button" onClick={() => download('Satyendra_Kumar.vcf', 'text/vcard', briefVcard())}>SAVE CONTACT .VCF</button>
                  <button type="button" onClick={() => (navigator.share ? navigator.share({ title: 'Satyendra Kumar — Brief', url: CONFIG.portfolioUrl + '#brief' }).catch(() => {}) : copy(CONFIG.portfolioUrl + '#brief', 'Link copied'))}>SHARE BRIEF</button>
                </div>
                <section>
                  <h3 className="modal-kicker" style={{ marginTop: 22 }}>EXPERIENCE</h3>
                  {DATA.experience.map((r) => (<div className="sheet-entry" key={r.id}><div className="sheet-entry-title">{r.title} — {r.railTitle}</div><p className="spot-summary">{r.period} · {r.summary}</p></div>))}
                </section>
                <section>
                  <h3 className="modal-kicker" style={{ marginTop: 22 }}>OPEN SOURCE CONTRIBUTIONS</h3>
                  {gh.openSourcePRs.map((pr) => (
                    <div className="sheet-entry" key={pr.url}>
                      <div className="sheet-entry-title">
                        <a className="sheet-oss-link" href={pr.url} target="_blank" rel="noopener noreferrer">{pr.repo} #{pr.number} ↗</a>
                        <span className={'proof-badge' + (pr.status === 'merged' ? ' ok' : '')}>{pr.status === 'merged' ? 'MERGED ✓' : pr.status.toUpperCase()}</span>
                      </div>
                      <p className="spot-summary">{pr.title}</p>
                    </div>
                  ))}
                </section>
                <section>
                  <h3 className="modal-kicker" style={{ marginTop: 22 }}>FLAGSHIP BUILDS ({DATA.projectsFlagship.length})</h3>
                  {DATA.projectsFlagship.map((r) => (<div className="sheet-entry" key={r.id}><div className="sheet-entry-title">{r.title}<span className={'proof-badge' + (PROJ[r.id]?.repoUrl ? ' ok' : '')}>{PROJ[r.id]?.repoUrl ? 'REPO ✓' : 'CASE ONLY'}</span>{PROJ[r.id]?.liveDemo && <span className="proof-badge ok">LIVE ✓</span>}</div><p className="spot-summary">{r.period} · {r.summary}</p></div>))}
                  <div className="sheet-entry"><div className="sheet-entry-title">AI &amp; MCP Labs ({DATA.projectsLabs.length})</div><p className="spot-summary">{DATA.projectsLabs.map((l) => l.title).join(' · ')}</p></div>
                </section>
              </div>
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>}

      {cmd && <Dialog.Root open={cmd} onOpenChange={setCmd}>
        <Dialog.Portal>
          <Dialog.Overlay className="modal-backdrop is-open">
            <Dialog.Content className="cmd-card" aria-describedby={undefined}>
              <Dialog.Title className="sr-seo">Command palette</Dialog.Title>
              <Command label="Command palette">
                <div className="cmd-search-row"><Command.Input className="cmd-input" placeholder="Jump to a section, project or action…" autoFocus /></div>
                <Command.List className="cmd-list">
                  <Command.Empty className="cmd-empty">No matches</Command.Empty>
                  <Command.Group heading="SECTIONS">{MODES.map((m, n) => <Command.Item key={m} className="cmd-item" value={NAV[n]} onSelect={() => go(m)}><span className="cmd-item-title">{NAV[n]}</span><span className="cmd-kbd">{n + 1}</span></Command.Item>)}</Command.Group>
                  <Command.Group heading="PROJECTS">{DATA.projectsFlagship.map((p, n) => <Command.Item key={p.id} className="cmd-item" value={p.title} onSelect={() => { setTab('flagship'); go('projects', n); }}><span className="cmd-item-title">{p.title}</span></Command.Item>)}</Command.Group>
                  <Command.Group heading="SEASON THEME">
                    <Command.Item className="cmd-item" onSelect={() => { pickSeason('auto'); setCmd(false); }}><span className="cmd-item-title">Theme: Auto ({SEASONS[autoSeason].label})</span></Command.Item>
                    {(['monsoon', 'summer', 'winter', 'classic'] as ActiveSeason[]).map((s) => (
                      <Command.Item key={s} className="cmd-item" onSelect={() => { pickSeason(s); setCmd(false); }}><span className="cmd-item-title">Theme: {SEASONS[s].label} ({SEASONS[s].tag})</span></Command.Item>
                    ))}
                  </Command.Group>
                  <Command.Group heading="ACTIONS">
                    <Command.Item className="cmd-item" onSelect={() => { setCmd(false); setTailor(true); }}><span className="cmd-item-title">Match a job description (JD fit)</span><span className="cmd-kbd">T</span></Command.Item>
                    <Command.Item className="cmd-item" onSelect={() => { setCmd(false); setBrief(true); }}><span className="cmd-item-title">Open 1-Page Recruiter Brief</span><span className="cmd-kbd">B</span></Command.Item>
                    <Command.Item className="cmd-item" onSelect={() => { setCmd(false); copy(CONFIG.email, 'Email copied'); }}><span className="cmd-item-title">Copy email</span></Command.Item>
                    <Command.Item className="cmd-item" onSelect={() => window.open(CONFIG.githubUrl, '_blank')}><span className="cmd-item-title">Open GitHub</span></Command.Item>
                    <Command.Item className="cmd-item" onSelect={() => window.open(CONFIG.linkedinUrl, '_blank')}><span className="cmd-item-title">Open LinkedIn</span></Command.Item>
                  </Command.Group>
                </Command.List>
              </Command>
              <div className="cmd-foot"><span><kbd>↵</kbd> select</span><span><kbd>↑↓</kbd> navigate</span><span><kbd>esc</kbd> close</span></div>
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog.Portal>
      </Dialog.Root>}
      {arch && <ArchModal item={item} open={arch} onOpenChange={setArch} />}
      {dossier && <Dossier open={dossier} onOpenChange={setDossier} />}
      {tailor && <TailorModal open={tailor} onOpenChange={setTailor} />}
      <Toaster theme="dark" position="bottom-center" />
    </main>
  );
}

function Body({ item, openSourcePRs, contactApiReady, go, openBrief, openDossier }: { item: Item; openSourcePRs: OpenSourcePR[]; contactApiReady: boolean; go: (m: Mode) => void; openBrief: () => void; openDossier: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', msg: '' });
  const [sending, setSending] = useState(false);
  const credActions = (item.credActions as { label: string; configKey?: string; href?: string; action?: string; primary?: boolean }[] | undefined) ?? [];
  const draftSubject = `${item.subjectPrefix ?? '[Portfolio Inquiry]'} ${form.name || 'Hiring Team'}`.trim();
  const draftBody = `${form.msg || 'Hi Satyendra,'}\n\nFrom: ${form.name || 'Visitor'}${form.email ? ` <${form.email}>` : ''}\nTo: ${CONFIG.email}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONFIG.email)}&su=${encodeURIComponent(draftSubject)}&body=${encodeURIComponent(draftBody)}`;
  const mailtoUrl = `mailto:${CONFIG.email}?subject=${encodeURIComponent(draftSubject)}&body=${encodeURIComponent(draftBody)}`;
  return (
    <div>
      {item.telemetry && <div className="telemetry-strip">{item.telemetry.map((t) => <div className="telemetry-item" key={t.k}><span className="telemetry-k">{t.k}</span><span className="telemetry-v"><CountUp value={t.v} /></span></div>)}</div>}
      {item.summary && <p className="spot-summary">{item.summary}</p>}
      {item.bullets && <ul className="spot-bullets">{item.bullets.map((b) => <li key={b}><span className="bullet-dot" /><span>{b}</span></li>)}</ul>}
      {item.quickJumps && <div className="quick-jump-strip">{item.quickJumps.map((q) => q.href ? <a key={q.label} className={'quick-jump-btn' + (q.accent ? ' is-accent' : '')} href={q.href} target="_blank" rel="noopener noreferrer">{q.label}</a> : <button key={q.label} type="button" className={'quick-jump-btn' + (q.accent ? ' is-accent' : '')} onClick={() => (q.action === 'sheet' ? openBrief() : go(q.mode as Mode))}>{q.label}</button>)}</div>}
      {credActions.length > 0 && (
        <div className="quick-jump-strip">
          {credActions.map((a) => {
            if (a.action === 'dossier') return <button key={a.label} type="button" className={'quick-jump-btn' + (a.primary ? ' is-accent' : '')} onClick={openDossier}>{a.label}</button>;
            const href = a.href || (a.configKey ? String((CONFIG as Record<string, unknown>)[a.configKey] ?? '') : '');
            if (!href || isStub(href)) return null;
            return <a key={a.label} className={'quick-jump-btn' + (a.primary ? ' is-accent' : '')} href={href} target="_blank" rel="noopener noreferrer">{a.label}</a>;
          })}
        </div>
      )}
      {item.ledger && <div className="stack-ledger">{item.ledger.map((r) => <div className="ledger-row" key={r.k}><span className="ledger-k">{r.k}</span><span className="ledger-v">{r.v}</span></div>)}</div>}
      {item.proofRows && <div className="proof-ledger">{item.proofRows.map((r) => <div className="proof-row" key={r.skill}><span className="proof-skill">{r.skill}</span><span className="proof-detail">{r.detail}</span><span className="proof-tag">{r.proof}</span></div>)}</div>}
      {Boolean(item.isOpenSourceLedger) && (
        <div className="proof-ledger oss-ledger">
          {openSourcePRs.map((pr) => (
            <a className="proof-row proof-row-link" key={pr.url} href={pr.url} target="_blank" rel="noopener noreferrer">
              <span className="proof-skill">{pr.repo} #{pr.number}</span>
              <span className="proof-detail">{pr.title}</span>
              <span className={'proof-tag ' + (pr.status === 'merged' ? 'is-merged' : 'is-open')}>{pr.status === 'merged' ? 'MERGED ✓' : `${pr.status.toUpperCase()} ↗`}</span>
            </a>
          ))}
        </div>
      )}
      {item.isContactLedger && (
        <div className="contact-ledger">
          <div className="contact-row"><div className="contact-left"><span className="contact-k">EMAIL</span><a className="contact-link" href={'mailto:' + CONFIG.email}>{CONFIG.email}</a></div><button type="button" className="copy-pill" onClick={() => copy(CONFIG.email, 'Email copied')}>Copy Email</button></div>
          <div className="contact-row"><div className="contact-left"><span className="contact-k">PHONE</span><a className="contact-link" href={'tel:+' + CONFIG.phoneE164}>{CONFIG.phoneDisplay}</a></div><a className="copy-pill" href={'https://wa.me/' + CONFIG.phoneE164} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div>
        </div>
      )}
      {item.isContactForm && (
        <form className="ed-form" onSubmit={async (e) => {
          e.preventDefault();
          if (sending) return;
          if (!contactApiReady) {
            window.open(gmailUrl, '_blank', 'noopener,noreferrer');
            return;
          }
          setSending(true);
          try {
            const res = await fetch('/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: form.name, email: form.email, subject: draftSubject, message: form.msg }),
            });
            const data = (await res.json()) as { delivered?: boolean; fallback?: string; error?: string };
            if (data.delivered) {
              toast.success('Message delivered to Satyendra.');
              setForm({ name: '', email: '', msg: '' });
            } else {
              window.open(gmailUrl, '_blank', 'noopener,noreferrer');
            }
          } catch {
            window.open(gmailUrl, '_blank', 'noopener,noreferrer');
          } finally {
            setSending(false);
          }
        }}>
          <div className="quick-jump-strip">{((item.prompts as string[]) ?? []).map((p) => <button key={p} type="button" className="prompt-chip" onClick={() => setForm((f) => ({ ...f, msg: p }))}>{p}</button>)}</div>
          <div className="ed-row-2">
            <div className="ed-field"><input className="ed-input" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="ed-field"><input className="ed-input" required type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          </div>
          <div className="ed-field"><textarea className="ed-textarea" required rows={3} placeholder={(item.placeholder as string) ?? 'Message'} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} /></div>
          <div className="ed-actions">
            <a className="copy-pill" href={mailtoUrl}>Mail App ↗</a>
            <button className="ed-submit-btn" type="submit" disabled={sending}>{sending ? 'Sending…' : contactApiReady ? 'Send message →' : 'Send via Gmail →'}</button>
          </div>
        </form>
      )}
    </div>
  );
}

function ArchModal({ item, open, onOpenChange }: { item: Item; open: boolean; onOpenChange: (o: boolean) => void }) {
  const flow = (item.archFlow as { title: string; sub: string }[] | undefined) ?? [];
  const shot = PROJ[item.id]?.previewImage;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-backdrop is-open">
          <Dialog.Content className="modal-card modal-wide" aria-describedby={undefined} onOpenAutoFocus={(e) => e.preventDefault()}>
            <div className="modal-header"><div><div className="modal-kicker">ARCHITECTURE &amp; UI · {item.domain}</div><Dialog.Title className="modal-name">{item.title}</Dialog.Title></div><Dialog.Close className="modal-close" aria-label="Close">✕</Dialog.Close></div>
            <div className="modal-body arch2">
              {flow.length > 0 && (
                <div className="arch2-track" style={{ ['--n' as string]: flow.length }}>
                  <div className="arch2-line" />
                  <span className="arch2-pulse" />
                  {flow.map((f, n) => (<div className="arch2-node" key={f.title}><b>0{n + 1}</b><strong>{f.title}</strong><span>{f.sub}</span></div>))}
                </div>
              )}
              <div className="arch2-shot">{shot ? <img src={shot} alt={item.title + ' screenshot'} loading="lazy" decoding="async" /> : <span>Screenshot slot · set previewImage in data/portfolio.ts</span>}</div>
              {item.summary && <p className="spot-summary">{item.summary}</p>}
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Dossier({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const L = CONFIG.hiringLogistics;
  const rows: [string, string][] = [['TARGET ROLES', L.targetRoles], ['AVAILABILITY', L.noticePeriod], ['LOCATIONS', L.locations], ['EMAIL', CONFIG.email.toUpperCase()], ['PHONE', CONFIG.phoneDisplay]];
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-backdrop is-open">
          <Dialog.Content className="modal-card" aria-describedby={undefined} onOpenAutoFocus={(e) => e.preventDefault()}>
            <div className="modal-header"><div><div className="modal-kicker">RECRUITER DOSSIER</div><Dialog.Title className="modal-name">Satyendra Kumar</Dialog.Title><div className="modal-role">Java Full-Stack Developer</div></div><Dialog.Close className="modal-close" aria-label="Close">✕</Dialog.Close></div>
            <div className="modal-body">
              <div className="stack-ledger">{rows.map(([k, v]) => <div className="ledger-row" key={k}><span className="ledger-k">{k}</span><span className="ledger-v">{v}</span></div>)}</div>
              <div className="brief-export" style={{ marginTop: 18 }}>
                <a className="ed-submit-btn" href={CONFIG.resumePdfUrl} target="_blank" rel="noopener noreferrer">View Resume PDF ↗</a>
                <a className="btn-secondary" href={CONFIG.resumePdfUrl} download>Download</a>
                <button className="btn-secondary" type="button" onClick={() => copy(CONFIG.email, 'Email copied')}>Copy Email</button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
