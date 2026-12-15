import preview from '../../../.storybook/preview';
import { DetailItem } from '../DetailItem';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { DetailSection } from './DetailSection';
import { figmaVariants } from './DetailSection.variants';

type G = Record<string, unknown>;
const section = (g: G, columns: 1 | 2 | 3) => (
  <div style={{ inlineSize: 'var(--sandbox-content-width)' }}>
    <DetailSection columns={columns} title={sample(g, 'Workshop Overview', 'نظرة عامة على الورشة')}>
      <DetailItem label={sample(g, 'Assessment', 'التقييم')}>{sample(g, 'CMMI Development v2.0', 'CMMI للتطوير الإصدار 2.0')}</DetailItem>
      <DetailItem label={sample(g, 'Facilitator', 'الميسّر')}>{sample(g, 'Rana Youssef', 'رنا يوسف')}</DetailItem>
      <DetailItem label={sample(g, 'Date', 'التاريخ')}>{sample(g, 'Apr 1, 2026', '1 أبريل 2026')}</DetailItem>
    </DetailSection>
  </div>
);
const meta = preview.meta({ title: 'Patterns/Containers/DetailSection', component: DetailSection, args: { children: null }, render: (_a, { globals }) => section(globals, 2) });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => section(globals, p.columns)} /> });
