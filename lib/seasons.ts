export type SeasonChoice = 'auto' | 'monsoon' | 'summer' | 'winter' | 'classic';
export type ActiveSeason = Exclude<SeasonChoice, 'auto'>;

export interface SeasonMeta {
  id: ActiveSeason;
  label: string;
  tag: string;
  accent: string;
  accentSoft: string;
  accentSecondary: string;
  bg: string;
  veil: string;
  banner: string;
  hint: string;
}

export const SEASONS: Record<ActiveSeason, SeasonMeta> = {
  monsoon: {
    id: 'monsoon',
    label: 'Monsoon',
    tag: 'RAIN',
    accent: '#00E5FF',
    accentSoft: 'rgba(0, 229, 255, 0.20)',
    accentSecondary: '#67E8F9',
    bg: '#02070b',
    veil: 'linear-gradient(160deg, #00e5ff 0%, #0e7490 42%, #082f49 78%, #02070b 100%)',
    banner: 'MONSOON · RAIN',
    hint: 'Electric cyan UI',
  },
  summer: {
    id: 'summer',
    label: 'Summer',
    tag: 'HEAT',
    accent: '#FFB300',
    accentSoft: 'rgba(255, 179, 0, 0.20)',
    accentSecondary: '#FDE047',
    bg: '#070402',
    veil: 'radial-gradient(circle at 50% 46%, #fde047 0%, #ffb300 32%, #431407 74%, #0a0401 100%)',
    banner: 'SUMMER · HEAT',
    hint: 'Solar gold UI',
  },
  winter: {
    id: 'winter',
    label: 'Winter',
    tag: 'FOG',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.20)',
    accentSecondary: '#BAE6FD',
    bg: '#03060c',
    veil: 'radial-gradient(circle at 50% 46%, #7dd3fc 0%, #0ea5e9 30%, #0b2442 72%, #040914 100%)',
    banner: 'WINTER · FOG',
    hint: 'Misty ice-blue UI',
  },
  classic: {
    id: 'classic',
    label: 'Classic',
    tag: 'CLASSIC',
    accent: '#00E676',
    accentSoft: 'rgba(0, 230, 118, 0.20)',
    accentSecondary: '#69F0AE',
    bg: '#040608',
    veil: 'linear-gradient(180deg, #04331d 0%, #040608 100%)',
    banner: 'CLASSIC',
    hint: 'Crisp emerald green UI',
  },
};

export function getAutoSeason(date = new Date()): ActiveSeason {
  const m = date.getMonth() + 1; // 1-12
  if (m >= 6 && m <= 9) return 'monsoon';
  if (m >= 3 && m <= 5) return 'summer';
  if (m >= 10 || m <= 2) return 'winter';
  return 'classic';
}
