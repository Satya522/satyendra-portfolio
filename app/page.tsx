import Portfolio from '../components/Portfolio';
import { DATA } from '../data/portfolio';

const LABELS: Record<string, string> = {
  about: 'About',
  experience: 'Work Experience',
  projectsFlagship: 'Flagship Projects (04)',
  projectsLabs: 'AI & MCP Labs (03)',
  stack: 'Tech Stack',
  credentials: 'Credentials',
  contact: 'Contact',
};
const label = (k: string) => LABELS[k] ?? k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());

export default function Page() {
  return (
    <>
      <Portfolio />
      {/* Server-rendered, crawlable copy of every section (ATS scrapers, link previews, AI agents) */}
      <div className="sr-seo">
        {Object.entries(DATA).map(([k, items]) => (
          <section key={k}>
            <h2>{label(k)}</h2>
            {items.map((it) => (
              <article key={it.id}>
                <h3>{it.title}{it.railTitle && it.railTitle !== it.title ? ` — ${it.railTitle}` : ''}{it.period ? ` (${it.period})` : ''}</h3>
                <p>{it.summary ?? it.railSub}</p>
                {it.bullets && <ul>{it.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                {it.stack && <p>{it.stack.join(', ')}</p>}
              </article>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
