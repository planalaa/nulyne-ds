import preview from '../../../.storybook/preview';
import { BulletItem } from '../../components/BulletItem';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ListCard } from './ListCard';
import { figmaVariants, type ListCardVariantProps } from './ListCard.variants';

type G = Record<string, unknown>;
const card = (g: G, p: ListCardVariantProps) => (
  <div style={{ inlineSize: 'var(--sandbox-list-card-width)' }}>
    <ListCard {...p} title={sample(g, 'In Scope', 'ضمن النطاق')}>
      {[sample(g, 'Web + mobile beneficiary portal', 'بوابة المستفيدين على الويب والجوال'), sample(g, 'Single sign-on with the national ID', 'تسجيل دخول موحّد بالهوية الوطنية'), sample(g, 'Service application, tracking and payment', 'تقديم الخدمات وتتبعها والدفع')].map((t) => <BulletItem key={t} size="sm" tone={p.tone === 'accent' ? 'neutral' : p.tone}>{t}</BulletItem>)}
    </ListCard>
  </div>
);
const meta = preview.meta({ title: 'Patterns/Containers/ListCard', component: ListCard, args: { children: null }, render: (_a, { globals }) => card(globals, { tone: 'neutral', surface: 'card' }) });
export const Default = meta.story({});
/** All 8 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p)} /> });
