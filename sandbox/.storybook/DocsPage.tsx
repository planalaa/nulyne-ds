import { Controls, Markdown, Primary, Stories, Title, useOf } from '@storybook/addon-docs/blocks';

// Shared Docs page (S2-5): the text generated from the component's Figma docs container
// (docs/components/*.md, never edited by hand), then the primary story with its code,
// the props table and every story. One template for every component; no MDX per component.
const files = import.meta.glob('../../docs/components/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

type Cover = { set: string; id: string; section?: string; via?: string };
type Doc = { name: string; url: string; covers: Cover[]; lint: string[]; exported: string; body: string };

const docs: Doc[] = Object.values(files).map((text) => {
  const [, head = '', body = ''] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const f: Record<string, unknown> = {};
  for (const line of head.split('\n')) { const i = line.indexOf(': '); if (i > 0 && !line.startsWith('#')) f[line.slice(0, i)] = JSON.parse(line.slice(i + 2)); }
  const figma = f.figma as { name: string; url: string };
  return { name: figma.name, url: figma.url, covers: f.covers as Cover[], lint: f.lint as string[], exported: f.exported as string, body };
});

function sectionOf(body: string, set: string): string | null {
  const parts = body.split(/\n(?=## )/);
  return parts.find((p) => p.startsWith(`## ${set}\n`)) ?? null;
}

export function DocsPage() {
  const meta = useOf('meta') as { csfFile: { meta: { title?: string; component?: { displayName?: string; name?: string } } } };
  const m = meta.csfFile.meta;
  const set = m.component?.displayName ?? m.component?.name ?? m.title?.split('/').pop() ?? '';
  const doc = docs.find((d) => d.covers.some((c) => c.set === set));
  const cover = doc?.covers.find((c) => c.set === set);
  const text = doc && cover?.section ? sectionOf(doc.body, set) : doc?.body;
  return (
    <>
      <Title />
      {doc?.lint.length ? (
        <div role="note" style={{ borderInlineStart: '4px solid var(--nl-border-warning)', paddingInline: 'var(--nl-space-md)', marginBlock: 'var(--nl-space-md)' }}>
          <Markdown>{`**Figma docs to update:** ${doc.lint.join(' · ')}`}</Markdown>
        </div>
      ) : null}
      {text ? <Markdown>{text}</Markdown> : <Markdown>{`*No docs exported for ${set} yet. Figma is the source: see the Design tab.*`}</Markdown>}
      {doc && cover?.section ? <Markdown>{`Documented in [${doc.name}](${doc.url}) (Figma).`}</Markdown> : null}
      {doc ? <Markdown>{`<small>Generated from [${doc.name}](${doc.url}) on ${doc.exported}. Edit the text in Figma.</small>`}</Markdown> : null}
      <Primary />
      <Controls />
      <Stories />
    </>
  );
}
