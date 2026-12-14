import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { BulletItem } from './BulletItem';
import { figmaVariants } from './BulletItem.variants';

type G = Record<string, unknown>;
const text = (g: G) => sample(g, 'Define a balanced set of KPIs aligned to strategic objectives.', 'حدد مجموعة متوازنة من مؤشرات الأداء المرتبطة بالأهداف الاستراتيجية.');
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)', margin: 0, padding: 0 };

const meta = preview.meta({
  title: 'Components/Result parts/BulletItem',
  component: BulletItem,
  args: { tone: 'neutral', size: 'md', type: 'bullet' },
  render: (args, { globals }) => <ul style={width}><BulletItem {...args} number={sample(globals, '1.', '1.')}>{text(globals)}</BulletItem></ul>,
});

export const Default = meta.story({});
/** Every Figma variant (without dir): bullet × tone × size; numbered × size. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => (
    <VariantMatrix variants={figmaVariants} render={(p) => (p.type === 'numbered' ? <ol style={width}><BulletItem {...p} number={sample(globals, '1.', '1.')}>{text(globals)}</BulletItem></ol> : <ul style={width}><BulletItem {...p}>{text(globals)}</BulletItem></ul>)} />
  ),
});
export const Small = meta.story({ args: { size: 'sm' } });
export const Numbered = meta.story({ args: { type: 'numbered' } });
export const Success = meta.story({ args: { tone: 'success' } });
export const Error = meta.story({ args: { tone: 'error' } });
export const Accent = meta.story({ args: { tone: 'accent' } });
