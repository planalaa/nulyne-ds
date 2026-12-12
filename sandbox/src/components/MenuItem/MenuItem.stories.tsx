import { Badge } from '../Badge';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { MenuItem } from './MenuItem';
import { figmaVariants } from './MenuItem.variants';

type G = Record<string, unknown>;
const box = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };

const meta = preview.meta({
  title: 'Components/Select/MenuItem',
  component: MenuItem,
  args: { size: 'md', type: 'default', isCheckbox: false, isSelected: false, disabled: false, hasLeadingIcon: true },
  render: (args, { globals }) => <div role="listbox" aria-label="Preview" style={box}><MenuItem {...args} label={sample(globals, 'Plan A', 'الخطة أ')} description={sample(globals, 'Short description', 'وصف قصير')} trailingText="⌘+N" /></div>,
});
export const Default = meta.story({});
/** Every Figma variant (without dir). Hover is forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div role="listbox" aria-label="Preview" style={box}><MenuItem {...p} label={sample(globals, 'Plan A', 'الخطة أ')} /></div>} /> });
export const Hover = meta.story({ parameters: pseudo.hover });
export const Selected = meta.story({ args: { isSelected: true } });
export const Small = meta.story({ args: { size: 'sm' } });
export const WithDescriptionAndShortcut = meta.story({ args: { hasDescription: true, hasTrailingText: true } });
export const DisabledWithHelp = meta.story({ args: { type: 'error', disabled: true, hasHelpIcon: true, helpLabel: 'Why is Delete unavailable?' } });
export const WithBadge = meta.story({ args: { hasBadge: true, badge: <Badge tone="warning">Returned</Badge> } });
export const Checkbox = meta.story({ args: { isCheckbox: true, isSelected: true, size: 'sm' } });
