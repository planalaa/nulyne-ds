import { Plus } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { EmptyState } from './EmptyState';
import { figmaVariants } from './EmptyState.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ title: sample(g, 'No assessments yet', 'لا توجد تقييمات بعد'), description: sample(g, 'Create your first assessment to get started.', 'أنشئ أول تقييم لبدء العمل.'), action: <Button variant="primary" size="md" leadingIcon={Plus}>{sample(g, 'Create assessment', 'إنشاء تقييم')}</Button> });
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta = preview.meta({ title: 'Components/Empty state/EmptyState', component: EmptyState, args: { surface: 'plain' }, render: (args, { globals }) => <div style={width}><EmptyState {...args} {...copy(globals)} /></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><EmptyState {...p} {...copy(globals)} /></div>} /> });
