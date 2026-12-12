import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Disclosure } from './Disclosure';
import { figmaVariants } from './Disclosure.variants';

type G = Record<string, unknown>;
const title = (g: G) => sample(g, 'Gap Analysis Methodology', 'منهجية تحليل الفجوات');
const body = (g: G) => <p style={{ margin: 0 }}>{sample(g, 'Gaps compare each item’s current score with its target.', 'تقارن الفجوات الدرجة الحالية لكل بند بهدفه.')}</p>;

const meta = preview.meta({ title: 'Components/Result parts/Disclosure', component: Disclosure, args: { tone: 'accent', defaultExpanded: true }, render: (args, { globals }) => <Disclosure {...args} title={title(globals)}>{body(globals)}</Disclosure> });
export const Default = meta.story({});
/** All 6 Figma variants (without dir): tone × isExpanded. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}><Disclosure {...p} title={title(globals)}>{body(globals)}</Disclosure></div>} /> });
export const Neutral = meta.story({ args: { tone: 'neutral' } });
export const SectionWithCountAndAction = meta.story({ render: (_a, { globals }) => <Disclosure tone="section" defaultExpanded title={title(globals)} hasCount count={20} hasAction action={<Button variant="secondary" size="md">{sample(globals, 'Edit', 'تعديل')}</Button>}>{body(globals)}</Disclosure> });
