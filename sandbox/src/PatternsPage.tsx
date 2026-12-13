import setsTxt from '../../docs/figma/pattern-sets.txt?raw';
import { patternCatalog } from './patterns/catalog';

// Pattern pages and sets in Figma order, read from the snapshot (no copied list).
const groups: { page: string; sets: { name: string; id: string; variants: number }[] }[] = [];
for (const line of setsTxt.split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [page, name, id, variants] = line.split('|');
  let group = groups.find((g) => g.page === page);
  if (!group) groups.push((group = { page, sets: [] }));
  group.sets.push({ name, id, variants: Number(variants) });
}
const total = groups.reduce((n, g) => n + g.sets.length, 0);

export function PatternsPage() {
  const built = groups.reduce((n, g) => n + g.sets.filter((s) => patternCatalog[s.name]).length, 0);
  return (
    <>
      <h1 className="page-title">Patterns</h1>
      <p className="lead">
        Every pattern set on the Figma "— Patterns —" pages (outside Data display), grouped like the Figma pages. {built} of {total} built. How they fit
        together: docs/patterns.md.
      </p>
      {groups.map((g) => (
        <section key={g.page} className="section" aria-labelledby={`pattern-page-${g.sets[0].id}`}>
          <h2 id={`pattern-page-${g.sets[0].id}`} className="section-title">{g.page}</h2>
          {g.sets.map((s) => {
            const render = patternCatalog[s.name];
            return (
              <div key={s.id} className="scale">
                <h3 className="group-title">
                  {s.name} <span className="note">({s.variants} Figma variants, node {s.id})</span>
                </h3>
                {render ? render() : <p className="note">Not built yet.</p>}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
