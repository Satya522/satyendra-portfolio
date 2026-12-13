'use client';
import { useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { toast } from 'sonner';
import { CONFIG, DATA, type Item } from '../data/portfolio';

type PCfg = Record<string, { repoUrl?: string; liveDemo?: string; previewImage?: string }>;
const PROJ = CONFIG.projects as PCfg;
const ALL = (Object.values(DATA) as Item[][]).flat().filter((x) => x.stack?.length);
const PROJECTS = ALL.filter((x) => PROJ[x.id] !== undefined);

const TERMS: Record<string, string[]> = {
  java: ['java'],
  'spring boot': ['spring boot', 'springboot', 'spring'],
  hibernate: ['hibernate', 'jpa'],
  'rest api': ['rest', 'restful'],
  microservices: ['microservice'],
  sql: ['sql'],
  postgresql: ['postgres'],
  mysql: ['mysql'],
  mongodb: ['mongo'],
  redis: ['redis'],
  react: ['react'],
  'next.js': ['next.js', 'nextjs'],
  typescript: ['typescript'],
  javascript: ['javascript'],
  'node.js': ['node.js', 'nodejs'],
  python: ['python'],
  aws: ['aws', 'amazon web services'],
  docker: ['docker'],
  kubernetes: ['kubernetes', 'k8s'],
  'ci/cd': ['ci/cd', 'github actions', 'jenkins'],
  jwt: ['jwt', 'oauth'],
  graphql: ['graphql'],
  kafka: ['kafka'],
  junit: ['junit', 'testing'],
  llm: ['llm', 'gemini', 'openai', 'langchain', 'genai', 'mcp'],
  git: ['git'],
  salesforce: ['salesforce'],
  'power bi': ['power bi'],
  azure: ['azure'],
  gcp: ['gcp', 'google cloud'],
  golang: ['golang'],
};

const has = (text: string, keys: string[]) =>
  keys.some((k) => new RegExp(`(^|[^a-z0-9+#])${k.replace(/[.+/]/g, '\\$&')}($|[^a-z0-9+#])`, 'i').test(text) || (k.length > 4 && text.includes(k)));
const blob = (x: Item) => [x.title, x.summary, ...(x.bullets ?? []), ...(x.stack ?? [])].join(' ').toLowerCase();
const DATA_TEXT = ALL.map(blob).join(' ');

export function TailorModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [jd, setJd] = useState('');
  const r = useMemo(() => {
    const t = jd.toLowerCase();
    const asked = Object.keys(TERMS).filter((k) => has(t, [k, ...TERMS[k]]));
    const matched = asked.filter((k) => has(DATA_TEXT, [k, ...TERMS[k]]));
    const gaps = asked.filter((k) => !matched.includes(k));
    const ranked = PROJECTS
      .map((p) => ({ p, hit: matched.filter((k) => has(blob(p), [k, ...TERMS[k]])) }))
      .filter((x) => x.hit.length)
      .sort((a, b) => b.hit.length - a.hit.length)
      .slice(0, 3);
    return { asked, matched, gaps, ranked, fit: asked.length ? Math.round((matched.length / asked.length) * 100) : 0 };
  }, [jd]);

  const summary = `Fit ${r.fit}% for this role.\nMatched: ${r.matched.join(', ') || '-'}\nBest projects: ${r.ranked.map((x) => x.p.title).join(', ') || '-'}\nNot shown yet: ${r.gaps.join(', ') || '-'}\n${CONFIG.portfolioUrl}`;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-backdrop is-open">
          <Dialog.Content className="modal-card modal-sheet" aria-describedby={undefined}>
            <div className="modal-header">
              <div>
                <div className="modal-kicker">RECRUITER MATCH · CLIENT-SIDE JD ANALYZER</div>
                <Dialog.Title className="modal-name">Does My Profile Match This Job?</Dialog.Title>
              </div>
              <Dialog.Close className="modal-close" aria-label="Close">✕</Dialog.Close>
            </div>
            <div className="modal-body sheet-scroll tailor-body">
              <p className="spot-summary" style={{ marginTop: 0 }}>
                Paste any job description below. Matching runs locally in your browser against Satyendra&apos;s projects, stack, and work history — nothing is uploaded.
              </p>
              <textarea
                className="ed-textarea"
                rows={5}
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste job description here (e.g. Java, Spring Boot, Next.js, TypeScript, PostgreSQL, AWS, Docker)…"
              />
              {r.asked.length > 0 ? (
                <div className="tailor-result">
                  <div className="tailor-score">
                    <b>{r.fit}%</b>
                    <span>of the technologies in this JD match Satyendra&apos;s builds &amp; experience ({r.matched.length}/{r.asked.length})</span>
                  </div>
                  <h3 className="modal-kicker" style={{ marginTop: 14 }}>BEST MATCHING PROJECTS</h3>
                  {r.ranked.map(({ p, hit }) => (
                    <div className="sheet-entry" key={p.id}>
                      <div className="sheet-entry-title">{p.title}</div>
                      <p className="spot-summary">{p.summary}</p>
                      <div className="tailor-chips">
                        {hit.map((h) => <span key={h}>{h}</span>)}
                      </div>
                    </div>
                  ))}
                  {r.gaps.length > 0 && (
                    <>
                      <h3 className="modal-kicker" style={{ marginTop: 14 }}>ASKED FOR, NOT SHOWN YET</h3>
                      <div className="tailor-chips is-gap">
                        {r.gaps.map((g) => <span key={g}>{g}</span>)}
                      </div>
                    </>
                  )}
                  <div className="brief-export" style={{ marginTop: 14 }}>
                    <button type="button" onClick={() => navigator.clipboard.writeText(summary).then(() => toast.success('Match summary copied')).catch(() => toast.error('Copy failed'))}>COPY MATCH SUMMARY</button>
                  </div>
                </div>
              ) : jd.trim() ? (
                <p className="spot-summary">No known tech keywords found in that text yet.</p>
              ) : null}
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
