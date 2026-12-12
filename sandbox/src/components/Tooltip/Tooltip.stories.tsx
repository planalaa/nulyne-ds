import { CircleQuestionMark } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { TooltipListItem } from '../TooltipListItem';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Tooltip } from './Tooltip';
import { figmaVariants } from './Tooltip.variants';

type G = Record<string, unknown>;
const text = (g: G) => sample(g, 'Delete unavailable: this element already has an edit in the package.', 'لا يمكن الحذف: يوجد تعديل على هذا العنصر في الحزمة.');
const trigger = (g: G) => (
  <button type="button" aria-label={sample(g, 'Why is Delete unavailable?', 'لماذا الحذف غير متاح؟')} style={{ display: 'grid', placeItems: 'center', padding: 0, border: 0, background: 'transparent', color: 'var(--nl-icon-subtle)' }}>
    <CircleQuestionMark aria-hidden="true" />
  </button>
);
const pad = { padding: 'var(--nl-space-3xl)' };

const meta = preview.meta({ title: 'Components/Tooltip/Tooltip', component: Tooltip, args: { placement: 'top', children: <button type="button">?</button> }, render: (args, { globals }) => <div style={pad}><Tooltip placement={args.placement} content={text(globals)}>{trigger(globals)}</Tooltip></div> });
/** Hover (after ~300 ms) or Tab to the button; Esc closes. */
export const Default = meta.story({});
/** All 4 Figma placements (without dir), shown open. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={pad}><Tooltip {...p} open content={text(globals)}>{trigger(globals)}</Tooltip></div>} /> });
export const WithTitleAndList = meta.story({
  render: (_a, { globals }) => (
    <div style={pad}>
      <Tooltip open title={sample(globals, 'KPI Performance', 'أداء المؤشر')} list={<><TooltipListItem tone="severe">{sample(globals, 'Mobile Case Status', 'حالة الطلب عبر الجوال')}</TooltipListItem><TooltipListItem tone="low">{sample(globals, 'Portal uptime', 'جاهزية البوابة')}</TooltipListItem></>}>
        {trigger(globals)}
      </Tooltip>
    </div>
  ),
});
