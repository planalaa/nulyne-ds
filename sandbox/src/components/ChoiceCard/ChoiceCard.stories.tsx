import { Calendar } from 'lucide-react';
import { Badge } from '../Badge';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { ChoiceCard } from './ChoiceCard';
import { figmaVariants } from './ChoiceCard.variants';

type G = Record<string, unknown>;
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const copy = (g: G) => ({ label: sample(g, 'Annually', 'سنوياً'), description: sample(g, 'Once every year', 'مرة واحدة كل سنة'), status: sample(g, 'Published', 'منشورة') });

const meta = preview.meta({
  title: 'Components/Controls/ChoiceCard',
  component: ChoiceCard,
  args: { type: 'radio', size: 'md', checked: false, disabled: false, name: 'period' },
  render: (args, { globals }) => <div style={width}><ChoiceCard {...args} {...copy(globals)} /></div>,
});
export const Default = meta.story({});
/** Every Figma variant (without dir). Hover and focus are forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={p.type === 'tile' ? undefined : width}><ChoiceCard {...p} {...copy(globals)} name="matrix" /></div>} /> });
export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Selected = meta.story({ args: { checked: true } });
export const Checkbox = meta.story({ args: { type: 'checkbox', checked: true } });
export const ButtonType = meta.story({ args: { type: 'button', checked: true } });
export const Tile = meta.story({ args: { type: 'tile', checked: true }, render: (args, { globals }) => <ChoiceCard {...args} {...copy(globals)} /> });
export const WithDescriptionAndBadge = meta.story({ args: { hasDescription: true, hasBadge: true, badge: <Badge variant="outline">12 Participants</Badge> } });
export const CompactWithStatus = meta.story({ args: { size: 'compact', hasDescription: true, hasStatus: true } });
/** Figma `hasIcon` (20 Dec): type=button with a 16px leading icon, coloured like the label (selected, disabled follow). */
export const ButtonWithIcon = meta.story({ args: { type: 'button', icon: Calendar }, render: (args, { globals }) => <div style={{ display: 'grid', gap: 'var(--nl-space-sm)', ...width }}><ChoiceCard {...args} {...copy(globals)} /><ChoiceCard {...args} {...copy(globals)} checked /><ChoiceCard {...args} {...copy(globals)} disabled /></div> });
