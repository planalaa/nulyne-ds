// Adds per-component defaults to every story file's meta, without editing the 170 story files:
// main.ts appends `__nlApply(meta);` to every *.stories.tsx at build time. Story source stays as written, so
// Storybook's static readers (index, Vitest) still see `const meta = preview.meta({…})`.
import componentSets from '../../docs/figma/component-sets.txt?raw';
import dataDisplaySets from '../../docs/figma/data-display-sets.txt?raw';
import patternSets from '../../docs/figma/pattern-sets.txt?raw';
import a11yKnown from './a11y-known.json';

const FIGMA_FILE = 'RngKUPOsHTpz8bVBrAzQ7M';

// Figma set name → node id, from the read-only snapshots (docs/figma/*.txt): the Design tab (addon-designs).
const setIds = new Map<string, string>();
for (const line of [componentSets, dataDisplaySets, patternSets].join('\n').split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [, name, id] = line.split('|');
  setIds.set(name, id);
}

// Known axe findings waiting for Mustafa (#26): only these rules are off, only for these components.
const known = (a11yKnown as { components: Record<string, Record<string, string>> }).components;

type MetaLike = { input: { title?: string; component?: { displayName?: string; name?: string }; parameters?: Record<string, unknown> } };

/** Called at the end of every story file (see main.ts): fills in defaults on the meta before any story renders
 *  (stories read meta.input when they are composed). The story's own parameters win. */
export function __nlApply(meta: MetaLike): void {
  const input = meta.input;
  // The set name: the component's name, or the last part of the title when a meta has no component (e.g. GanttChart).
  const name = input.component?.displayName ?? input.component?.name ?? input.title?.split('/').pop() ?? '';
  const id = setIds.get(name);
  const rules = known[name] ? Object.keys(known[name]) : undefined;
  input.parameters = {
    ...(id ? { design: { type: 'figma', url: `https://www.figma.com/design/${FIGMA_FILE}/?node-id=${id.replace(':', '-')}` } } : {}),
    ...(rules ? { a11y: { test: 'error', config: { rules: rules.map((r) => ({ id: r, enabled: false })) } } } : {}),
    ...input.parameters,
  };
}
