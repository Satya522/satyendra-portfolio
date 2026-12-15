import { CONFIG, DATA, type Item } from '../data/portfolio';
import { FALLBACK_OSS_PRS, type OpenSourcePR } from './github';

type PCfg = Record<string, { repoUrl?: string; liveDemo?: string; previewImage?: string }>;
export const PROJ = CONFIG.projects as PCfg;
export const UPDATED = 'Dec 2026'; // EDIT when you update content
export const ALL_PROJECTS: Item[] = [...DATA.projectsFlagship, ...DATA.projectsLabs];

export function briefMarkdown(prs: OpenSourcePR[] = FALLBACK_OSS_PRS): string {
  const L = CONFIG.hiringLogistics;
  const out = [
    '# Satyendra Kumar — Java Full-Stack & AI Engineer',
    `> ${L.targetRoles} · ${L.noticePeriod} · ${L.locations}`,
    '',
    `BE CS (2024), 8.55 CGPA · AWS Certified Cloud Practitioner · Open Source Contributor (mui/mui-x) · Updated ${UPDATED}`,
    '',
    '## Experience',
  ];
  DATA.experience.forEach((r) => { out.push(`### ${r.title} — ${r.railTitle} (${r.period})`, `- ${r.summary ?? ''}`, ...(r.bullets ?? []).map((b) => `- ${b}`)); });
  out.push('', '## Open Source Contributions');
  prs.forEach((p) => { out.push(`- **${p.repo} #${p.number}** (${p.status.toUpperCase()}): ${p.title} — ${p.url}`); });
  out.push('', '## Flagship Projects');
  DATA.projectsFlagship.forEach((p) => { const x = PROJ[p.id] ?? {}; out.push(`### ${p.title} [${(p.stack ?? []).join(', ')}]${x.repoUrl ? ` — [repo](${x.repoUrl})` : ''}${x.liveDemo ? ` · [live](${x.liveDemo})` : ''}`, p.summary ?? ''); });
  out.push('', `## AI & MCP Labs (${DATA.projectsLabs.length})`);
  DATA.projectsLabs.forEach((p) => { out.push(`- **${p.title}** [${(p.stack ?? []).join(', ')}]: ${p.summary ?? ''}`); });
  out.push('', '## Links', `- Portfolio: ${CONFIG.portfolioUrl}#brief`, `- GitHub: ${CONFIG.githubUrl}`, `- LinkedIn: ${CONFIG.linkedinUrl}`, `- LeetCode: ${CONFIG.leetcodeUrl}`, `- Email: ${CONFIG.email} · ${CONFIG.phoneDisplay}`);
  return out.join('\n');
}

export function briefJson(prs: OpenSourcePR[] = FALLBACK_OSS_PRS): string {
  return JSON.stringify({
    basics: { name: 'Satyendra Kumar', label: 'Java Full-Stack & AI Engineer · Open Source Contributor', email: CONFIG.email, phone: CONFIG.phoneDisplay, url: CONFIG.portfolioUrl,
      location: { city: 'Thane', region: 'Maharashtra', countryCode: 'IN' }, profiles: [{ network: 'GitHub', url: CONFIG.githubUrl }, { network: 'LinkedIn', url: CONFIG.linkedinUrl }, { network: 'LeetCode', url: CONFIG.leetcodeUrl }] },
    work: DATA.experience.map((r) => ({ name: r.railTitle, position: r.title, summary: `${r.period} — ${r.summary ?? ''}`, highlights: r.bullets ?? [] })),
    openSource: prs.map((p) => ({ repo: p.repo, prNumber: p.number, title: p.title, status: p.status, url: p.url })),
    projects: ALL_PROJECTS.map((p) => ({ name: p.title, description: p.summary, url: PROJ[p.id]?.liveDemo || PROJ[p.id]?.repoUrl || '', keywords: p.stack ?? [] })),
    meta: { lastModified: UPDATED },
  }, null, 2);
}

export const briefVcard = (): string => ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Satyendra Kumar', 'N:Kumar;Satyendra;;;', 'TITLE:Java Full-Stack & AI Engineer',
  `EMAIL;TYPE=INTERNET:${CONFIG.email}`, `TEL;TYPE=CELL:+${CONFIG.phoneE164}`, `URL:${CONFIG.portfolioUrl}`, 'ADR;TYPE=WORK:;;;Thane;Maharashtra;;IN', 'END:VCARD'].join('\r\n');

export function download(name: string, mime: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: mime }));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
