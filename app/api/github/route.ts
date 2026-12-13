import { NextResponse } from 'next/server';
import { FALLBACK_GITHUB, FALLBACK_OSS_PRS, type GitHubPayload, type LiveRepo, type OpenSourcePR } from '../../../lib/github';

const USERNAME = 'Satya522';
const HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'satyendra-portfolio-next',
};

export const revalidate = 1800;

interface GhUser {
  public_repos?: number;
  followers?: number;
}

interface GhRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  topics?: string[];
}

interface GhPrSearch {
  items?: {
    number: number;
    title: string;
    html_url: string;
    state: 'open' | 'closed';
    repository_url: string;
    pull_request?: { merged_at: string | null };
  }[];
}

export async function GET() {
  try {
    const [userRes, reposRes, prsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, { headers: HEADERS, next: { revalidate: 1800 } }),
      fetch(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`, { headers: HEADERS, next: { revalidate: 1800 } }),
      fetch(`https://api.github.com/search/issues?q=author:${USERNAME}+type:pr&per_page=30`, { headers: HEADERS, next: { revalidate: 1800 } }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(FALLBACK_GITHUB, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } });
    }

    const user = (await userRes.json()) as GhUser;
    const rawRepos = (await reposRes.json()) as GhRepo[];
    const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    const repos: LiveRepo[] = rawRepos
      .filter((r) => !r.fork && r.name.toLowerCase() !== USERNAME.toLowerCase())
      .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
      .slice(0, 12)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description || `${r.language || 'Software'} repository on GitHub.`,
        url: r.html_url,
        homepage: r.homepage && r.homepage.startsWith('http') && !/codetrace\.dev/i.test(r.homepage) ? r.homepage : '',
        language: r.language || 'Code',
        stars: r.stargazers_count || 0,
        forks: r.forks_count || 0,
        pushedAt: r.pushed_at,
        topics: (r.topics ?? []).slice(0, 4),
      }));

    let openSourcePRs: OpenSourcePR[] = FALLBACK_OSS_PRS;
    if (prsRes.ok) {
      const prJson = (await prsRes.json()) as GhPrSearch;
      const external = (prJson.items ?? [])
        .map((p) => {
          const repo = p.repository_url.replace('https://api.github.com/repos/', '');
          const mergedAt = p.pull_request?.merged_at ?? null;
          const status: OpenSourcePR['status'] = mergedAt ? 'merged' : p.state === 'open' ? 'open' : 'closed';
          return { repo, number: p.number, title: p.title, url: p.html_url, status, mergedAt };
        })
        .filter((p) => !p.repo.toLowerCase().startsWith(`${USERNAME.toLowerCase()}/`) && !p.repo.toLowerCase().startsWith('ssatyendrak13/'));
      if (external.length > 0) openSourcePRs = external;
    }

    const payload: GitHubPayload = {
      username: USERNAME,
      source: 'live',
      fetchedAt: new Date().toISOString(),
      stats: {
        publicRepos: user.public_repos ?? repos.length,
        followers: user.followers ?? 0,
        totalStars,
        mergedPRs: openSourcePRs.filter((p) => p.status === 'merged').length,
        openPRs: openSourcePRs.filter((p) => p.status === 'open').length,
      },
      repos,
      openSourcePRs,
    };

    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' },
    });
  } catch {
    return NextResponse.json(FALLBACK_GITHUB, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } });
  }
}
