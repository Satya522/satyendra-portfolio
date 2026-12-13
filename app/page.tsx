import Portfolio from '../components/Portfolio';
import { DATA } from '../data/portfolio';

export default function Page() {
  return (
    <>
      <Portfolio />
      {/* Server-rendered, crawlable copy of every section (ATS scrapers, link previews, AI agents) */}
      <div className="sr-seo">
        {Object.entries(DATA).map(([k, items]) => (
          <section key={k}>
            <h2>{k}</h2>
            {items.map((it) => (<article key={it.id}><h3>{it.title}</h3><p>{it.summary ?? it.railSub}</p></article>))}
          </section>
        ))}
      </div>
    </>
  );
}
