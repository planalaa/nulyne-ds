import setsTxt from '../../docs/figma/component-sets.txt?raw';
import dataDisplayTxt from '../../docs/figma/data-display-sets.txt?raw';
import { catalog } from './components/catalog';

// Pages and sets in Figma order, read from the Figma snapshot (no copied list).
type Group = { page: string; sets: { name: string; id: string; variants: number }[] };
function read(txt: string, suffix = ''): Group[] {
  const out: Group[] = [];
  for (const line of txt.split('\n')) {
    if (!line || line.startsWith('#')) continue;
    const [page, name, id, variants] = line.split('|');
    let group = out.find((g) => g.page === page + suffix);
    if (!group) out.push((group = { page: page + suffix, sets: [] }));
    group.sets.push({ name, id, variants: Number(variants) });
  }
  return out;
}
const componentGroups = read(setsTxt);
// Data display (142:85) sits under "— Patterns —" in Figma; built as batch 10.
const dataDisplayGroups = read(dataDisplayTxt, ' (under Patterns)');
const groups = [...componentGroups, ...dataDisplayGroups];
const count = (gs: Group[]) => gs.reduce((n, g) => n + g.sets.length, 0);
const countBuilt = (gs: Group[]) => gs.reduce((n, g) => n + g.sets.filter((s) => catalog[s.name]).length, 0);

export function ComponentsPage() {
  return (
    <>
      <h1 className="page-title">Components</h1>
      <p className="lead">
        Every component set on the Figma "— Components —" pages, grouped like the Figma pages, plus the Data display page.{' '}
        {countBuilt(componentGroups)} of {count(componentGroups)} built; Data display {countBuilt(dataDisplayGroups)} of {count(dataDisplayGroups)}. The build order is in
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
