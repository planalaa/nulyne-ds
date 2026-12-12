import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { TagInput } from './TagInput';

type G = Record<string, unknown>;
function Live({ g }: { g: G }) {
  const [tags, setTags] = useState(['Governance', 'Risk', 'ISO 27001']);
  return <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}><TagInput label={sample(g, 'Tags', 'الوسوم')} placeholder={sample(g, 'Add tag', 'إضافة وسم')} value={tags} onChange={setTags} /></div>;
}
const meta = preview.meta({ title: 'Components/Badge/TagInput', component: TagInput, render: (_a, { globals }) => <Live g={globals} /> });
/** Figma has one variant (dir). Enter or "Add" adds a tag; each Tag removes itself. */
export const Default = meta.story({});
export const AllVariants = meta.story({});
