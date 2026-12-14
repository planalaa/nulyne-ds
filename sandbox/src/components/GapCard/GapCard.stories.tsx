import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { BulletItem } from '../BulletItem';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { GapCard, GapCardSection } from './GapCard';
import { figmaVariants } from './GapCard.variants';

type G = Record<string, unknown>;
const card = (g: G, layout: 'default' | 'compact', tone: 'neutral' | 'error' | 'success') =>
  layout === 'compact' ? (
    <GapCard layout="compact" tone={tone} title={tone === 'success' ? sample(g, 'Recommendation', 'توصية') : sample(g, 'Gap', 'فجوة')}>
      <ul style={{ margin: 0, padding: 0, display: 'contents' }}>
        <BulletItem size="sm">{sample(g, 'Long licensing time', 'طول مدة الترخيص')}</BulletItem>
        <BulletItem size="sm">{sample(g, 'Low digital adoption', 'ضعف التبني الرقمي')}</BulletItem>
      </ul>
    </GapCard>
  ) : (
    <GapCard
      title={sample(g, 'Strategy & Organization', 'الاستراتيجية والتنظيم')}
      priority={<Badge tone="info">{sample(g, 'Medium priority', 'أولوية متوسطة')}</Badge>}
      tags={<><Badge>{sample(g, 'Dimension: Strategy', 'البعد: الاستراتيجية')}</Badge><Badge>{sample(g, 'Question 1', 'السؤال 1')}</Badge></>}
      scores={<><Badge tone="info">Current: 3.5</Badge><Badge tone="success">Target: 4.0</Badge><Badge tone="error">Gap: 0.5</Badge></>}
    >
      <GapCardSection heading={sample(g, 'Pillar Gaps Overview', 'نظرة عامة على فجوات المحور')}>
        <ul style={{ margin: 0, padding: 0 }}><BulletItem size="sm">{sample(g, 'Vision and mission', 'الرؤية والرسالة')}</BulletItem></ul>
      </GapCardSection>
    </GapCard>
  );

const meta = preview.meta({ title: 'Components/Result parts/GapCard', component: GapCard, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}>{card(globals, 'default', 'neutral')}</div> });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}>{card(globals, p.layout, p.tone)}</div>} /> });
