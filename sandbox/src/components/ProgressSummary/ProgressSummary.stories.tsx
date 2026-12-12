import { Link } from '../Link';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ProgressSummary } from './ProgressSummary';
import { figmaVariants } from './ProgressSummary.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({
  title: sample(g, 'Assessment Name', 'اسم التقييم'),
  description: sample(g, 'Select a pillar to assess or track your progress.', 'اختر محوراً للتقييم أو تابع تقدمك.'),
  valueLabel: sample(g, 'Complete', 'مكتمل'),
  action: <Link href="#">{sample(g, 'Save & Exit', 'حفظ وخروج')}</Link>,
});

const meta = preview.meta({ title: 'Components/Progress/ProgressSummary', component: ProgressSummary, args: { layout: 'question', value: 50, hasDescription: true, hasAction: true }, render: (args, { globals }) => <ProgressSummary {...args} {...copy(globals)} /> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ProgressSummary {...p} value={50} {...copy(globals)} />} /> });
export const Summary = meta.story({ args: { layout: 'summary' } });
