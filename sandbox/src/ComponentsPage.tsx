import setsTxt from '../../docs/figma/component-sets.txt?raw';
import { catalog } from './components/catalog';

// Pages and sets in Figma order, read from the Figma snapshot (no copied list).
const groups: { page: string; sets: { name: string; id: string; variants: number }[] }[] = [];
for (const line of setsTxt.split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [page, name, id, variants] = line.split('|');
  let group = groups.find((g) => g.page === page);
  if (!group) groups.push((group = { page, sets: [] }));
  group.sets.push({ name, id, variants: Number(variants) });
}
const total = groups.reduce((n, g) => n + g.sets.length, 0);

export function ComponentsPage() {
  const built = Object.keys(catalog).length;
  return (
    <>
      <h1 className="page-title">Components</h1>
      <p className="lead">
        Every component set on the Figma "— Components —" pages, grouped like the Figma pages. {built} of {total} built; the build order is in
        docs/component-build-plan.md.
      </p>
      {groups.map((g) => (
        <section key={g.page} className="section" aria-labelledby={`page-${g.sets[0].id}`}>
          <h2 id={`page-${g.sets[0].id}`} className="section-title">
            {g.page}
          </h2>
          {g.sets.map((s) => {
            const render = catalog[s.name];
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
