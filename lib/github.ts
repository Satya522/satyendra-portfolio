export interface LiveRepo {
  id: number;
  name: string;
  description: string;
  url: string;
  homepage: string;
  language: string;
  stars: number;
  forks: number;
  pushedAt: string;
  topics: string[];
}

export interface OpenSourcePR {
  repo: string;
  number: number;
  title: string;
  url: string;
  status: 'merged' | 'open' | 'closed';
  mergedAt: string | null;
}

export interface GitHubPayload {
  username: string;
  source: 'live' | 'fallback';
  fetchedAt: string;
  stats: {
    publicRepos: number;
    followers: number;
    totalStars: number;
    mergedPRs: number;
    openPRs: number;
  };
  repos: LiveRepo[];
  openSourcePRs: OpenSourcePR[];
}

export const FALLBACK_OSS_PRS: OpenSourcePR[] = [
  {
    repo: 'mui/mui-x',
    number: 24498,
    title: '[charts] Fix theme augmentation typings',
    url: 'https://github.com/mui/mui-x/pull/24498',
    status: 'merged',
    mergedAt: '2026-12-11T19:29:47Z',
  },
  {
    repo: 'excalidraw/excalidraw',
    number: 13023,
    title: 'fix(element): align freedraw background fill with smoothed stroke centerline',
    url: 'https://github.com/excalidraw/excalidraw/pull/13023',
    status: 'open',
    mergedAt: null,
  },
  {
    repo: 'radix-ui/primitives',
    number: 4355,
    title: 'fix(menu): clear stale submenu pointer grace when moving across items',
    url: 'https://github.com/radix-ui/primitives/pull/4355',
    status: 'open',
    mergedAt: null,
  },
  {
    repo: 'TanStack/query',
    number: 12828,
    title: 'fix(svelte-query): sync createMutation result on subscribe and options change',
    url: 'https://github.com/TanStack/query/pull/12828',
    status: 'open',
    mergedAt: null,
  },
  {
    repo: 'TanStack/table',
    number: 6697,
    title: 'fix(table-core): recompute column memos when defaultColumn changes',
    url: 'https://github.com/TanStack/table/pull/6697',
    status: 'open',
    mergedAt: null,
  },
  {
    repo: 'shadcn-ui/ui',
    number: 13143,
    title: 'fix(input-group): preserve control slot and forward FormControl props',
    url: 'https://github.com/shadcn-ui/ui/pull/13143',
    status: 'open',
    mergedAt: null,
  },
  {
    repo: 'Redocly/redocly-cli',
    number: 3667,
    title: 'fix(client-generator): emit models for inline allOf schemas',
    url: 'https://github.com/Redocly/redocly-cli/pull/3667',
    status: 'open',
    mergedAt: null,
  },
];

export const FALLBACK_REPOS: LiveRepo[] = [
  {
    id: 1,
    name: 'JOB-HUNTER',
    description: 'AI-assisted career command center for discovering roles, tailoring applications, preparing for interviews, and tracking job-search momentum.',
    url: 'https://github.com/Satya522/JOB-HUNTER',
    homepage: '',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-01T00:00:00Z',
    topics: ['nextjs', 'spring-boot', 'postgresql', 'gemini'],
  },
  {
    id: 2,
    name: 'TypeForge',
    description: 'Typing platform with 25+ practice modules, roadmap, virtual keyboard, and 1500+ practice texts built with Next.js and Prisma.',
    url: 'https://github.com/Satya522/TypeForge',
    homepage: '',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-01T00:00:00Z',
    topics: ['nextjs', 'prisma', 'postgresql'],
  },
  {
    id: 3,
    name: 'CodeTrace',
    description: 'Interactive Code Visualization Engine — watch code execute step-by-step with live memory tracking, call stack & algorithm animations.',
    url: 'https://github.com/Satya522/CodeTrace',
    homepage: '',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-01T00:00:00Z',
    topics: ['nextjs', 'typescript', 'gemini'],
  },
  {
    id: 4,
    name: 'codeorbit',
    description: 'Integrated developer learning platform built with Next.js, Prisma, Clerk, PartyKit, and AI-assisted workflows.',
    url: 'https://github.com/Satya522/codeorbit',
    homepage: 'https://codeorbit-xi.vercel.app',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    pushedAt: '2026-12-01T00:00:00Z',
    topics: ['nextjs', 'clerk', 'prisma'],
  },
];

export const FALLBACK_GITHUB: GitHubPayload = {
  username: 'Satya522',
  source: 'fallback',
  fetchedAt: '2026-12-13T00:00:00Z',
  stats: {
    publicRepos: 34,
    followers: 0,
    totalStars: 0,
    mergedPRs: 1,
    openPRs: 6,
  },
  repos: FALLBACK_REPOS,
  openSourcePRs: FALLBACK_OSS_PRS,
};
