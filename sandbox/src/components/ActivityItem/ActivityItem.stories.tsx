import preview from '../../../.storybook/preview';
import { ChangeLine } from '../ChangeLine';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ActivityItem } from './ActivityItem';
import { figmaVariants } from './ActivityItem.variants';

type G = Record<string, unknown>;
const item = (g: G, type: 'comment' | 'update' | 'change') => (
  <ol style={{ margin: 0, padding: 0, inlineSize: 'var(--nl-filter-bar-search-max-width)' }}>
    <ActivityItem
      type={type}
      meta={sample(g, 'Jun 12 · Head of Department', '١٢ يونيو، رئيس القسم')}
      dateTime="2026-06-12"
      badge={sample(g, 'Update', 'تحديث')}
      changes={<ChangeLine label={sample(g, 'Project Status:', 'حالة المشروع:')} oldValue={sample(g, 'On Track', 'على المسار')} newValue={sample(g, 'At Risk', 'معرّض للخطر')} />}
    >
      {sample(g, 'Please prioritize the vendor contract.', 'يرجى إعطاء الأولوية لعقد المورّد.')}
    </ActivityItem>
  </ol>
);
const meta = preview.meta({ title: 'Components/Activity & RACI/ActivityItem', component: ActivityItem, render: (_a, { globals }) => item(globals, 'comment') });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => item(globals, p.type)} /> });
