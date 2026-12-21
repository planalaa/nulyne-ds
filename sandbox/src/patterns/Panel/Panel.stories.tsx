import { ClipboardList } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { Button } from '../../components/Button';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { Panel } from './Panel';
import { figmaVariants } from './Panel.variants';

type G = Record<string, unknown>;
const panel = (g: G, density: 'compact' | 'comfortable', extra = {}) => (
  <div style={{ inlineSize: 'var(--sandbox-panel-preview-width)' }}>
    <Panel density={density} title={sample(g, 'Section title', 'عنوان القسم')} description={sample(g, 'Short description of this section.', 'وصف قصير لهذا القسم.')} actions={<Button variant="outline" size="sm">{sample(g, 'Action', 'إجراء')}</Button>} {...extra}>
      <p style={{ margin: 0 }}>{sample(g, 'Content slot', 'محتوى القسم')}</p>
    </Panel>
  </div>
);
const meta = preview.meta({ title: 'Patterns/Containers/Panel', component: Panel, render: (_a, { globals }) => panel(globals, 'compact') });
export const Default = meta.story({});
export const Numbered = meta.story({ render: (_a, { globals }) => panel(globals, 'comfortable', { number: 1, actions: undefined }) });
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => panel(globals, p.density)} /> });
/** Figma `hasIcon` (20 Dec): FeaturedIcon (tone info by default) before the title. */
export const WithIcon = meta.story({ render: (_a, { globals }) => panel(globals, 'compact', { icon: ClipboardList, actions: undefined }) });
